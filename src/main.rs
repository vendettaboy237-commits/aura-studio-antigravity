use aura_theme::builder::{build_payload, list_themes, BuildOptions};
use aura_theme::cdp::verify_live;
use aura_theme::daemon::{run as run_daemon, DaemonOptions};
use aura_theme::installer::{install, launch_visual, print_status, repair, start_daemon, stop_daemon, uninstall};
use aura_theme::paths::AppPaths;
use aura_theme::sys::process_memory_stats;
use std::env;
use std::path::PathBuf;
use std::process::ExitCode;

fn print_help() {
    println!(
        r#"aura-theme v{} — Aura Studio by Vendetta 237 (Custom Theme Engine & Daemon pour Antigravity)

USAGE:
  aura-theme <COMMAND> [OPTIONS]

COMMANDS:
  build       Compiler themes/themes.json + engine/core.js -> dist/theme_payload.js
                [--themes <path>] [--engine <path>] [--out <path>]
  daemon      Lancer le daemon CDP + serveur média sécurisé au premier plan (Ctrl+C)
                [--watch-themes]
  start       Démarrer le daemon silencieux en arrière-plan
                [--watch-themes]
  stop        Arrêter le daemon actif
  status      Afficher PID, RAM, état du payload et port CDP
  install     Compiler, configurer les raccourcis Antigravity, activer l'autostart et démarrer
                [--no-startup] [--watch-themes]
  launch      Installation 1 clic + ouverture du Control Center visuel bilingue (FR/EN)
  repair      Réparation rapide après une mise à jour officielle d'Antigravity
  uninstall   Supprimer l'autostart, arrêter le daemon et restaurer l'UI par défaut
  verify      Diagnostic live CDP (themeActive, 0 live blur, 0 :has(), santé des sélecteurs)
  themes      Lister tous les presets configurés dans themes/themes.json

GLOBAL OPTIONS:
  --root <dir>    Spécifier manuellement la racine du projet
  -h, --help      Afficher cette aide
  -V, --version   Afficher la version"#,
        env!("CARGO_PKG_VERSION")
    );
}

fn take_value(args: &[String], idx: &mut usize, flag: &str) -> Result<String, String> {
    *idx += 1;
    args.get(*idx)
        .cloned()
        .ok_or_else(|| format!("Valeur manquante pour {flag}"))
}

fn run_cli() -> Result<ExitCode, String> {
    let raw_args: Vec<String> = env::args().skip(1).collect();
    if raw_args.is_empty() {
        print_help();
        return Ok(ExitCode::SUCCESS);
    }

    let mut explicit_root: Option<PathBuf> = None;
    let mut filtered: Vec<String> = Vec::with_capacity(raw_args.len());
    let mut i = 0;
    while i < raw_args.len() {
        match raw_args[i].as_str() {
            "--root" => {
                let val = take_value(&raw_args, &mut i, "--root")?;
                explicit_root = Some(PathBuf::from(val));
            }
            "-h" | "--help" => {
                print_help();
                return Ok(ExitCode::SUCCESS);
            }
            "-V" | "--version" => {
                println!("aura-theme {} (Aura Studio by Vendetta 237)", env!("CARGO_PKG_VERSION"));
                return Ok(ExitCode::SUCCESS);
            }
            other => filtered.push(other.to_string()),
        }
        i += 1;
    }

    let Some(cmd) = filtered.first().map(String::as_str) else {
        print_help();
        return Ok(ExitCode::SUCCESS);
    };
    let rest = &filtered[1..];
    let paths = AppPaths::discover(explicit_root.as_deref());

    match cmd {
        "build" => {
            let mut opts = BuildOptions {
                themes_path: paths.themes_json.clone(),
                engine_path: paths.engine_js.clone(),
                out_path: paths.payload_js.clone(),
            };
            let mut idx = 0;
            while idx < rest.len() {
                match rest[idx].as_str() {
                    "--themes" => {
                        opts.themes_path = PathBuf::from(take_value(rest, &mut idx, "--themes")?)
                    }
                    "--engine" => {
                        opts.engine_path = PathBuf::from(take_value(rest, &mut idx, "--engine")?)
                    }
                    "--out" => {
                        opts.out_path = PathBuf::from(take_value(rest, &mut idx, "--out")?)
                    }
                    other => return Err(format!("Option build inconnue : {other}")),
                }
                idx += 1;
            }
            let rep = build_payload(&opts).map_err(|e| e.to_string())?;
            println!(
                "[build] Compilé {} ({:.1} KB en {} ms) avec {} thème(s) : {}",
                rep.out_path.display(),
                rep.size_bytes as f64 / 1024.0,
                rep.elapsed_ms,
                rep.theme_names.len(),
                rep.theme_names.join(", ")
            );
            Ok(ExitCode::SUCCESS)
        }
        "daemon" => {
            let watch_themes = rest.iter().any(|a| a == "--watch-themes");
            run_daemon(DaemonOptions {
                paths,
                echo_stdout: true,
                watch_themes,
            })
            .map_err(|e| e.to_string())?;
            Ok(ExitCode::SUCCESS)
        }
        "start" => {
            let watch_themes = rest.iter().any(|a| a == "--watch-themes");
            let pid = start_daemon(&paths, watch_themes).map_err(|e| e.to_string())?;
            let ram = process_memory_stats(pid)
                .map(|m| format!(" ({:.2} MB RAM)", m.working_set_kb as f64 / 1024.0))
                .unwrap_or_default();
            println!("[start] Daemon Rust Aura Studio actif (PID {pid}){ram}.");
            Ok(ExitCode::SUCCESS)
        }
        "stop" => {
            match stop_daemon(&paths).map_err(|e| e.to_string())? {
                Some(pid) => println!("[stop] Daemon arrêté (PID {pid})."),
                None => println!("[stop] Aucun daemon actif."),
            }
            Ok(ExitCode::SUCCESS)
        }
        "status" => {
            print_status(&paths);
            Ok(ExitCode::SUCCESS)
        }
        "install" => {
            let no_startup = rest.iter().any(|a| a == "--no-startup");
            let watch_themes = rest.iter().any(|a| a == "--watch-themes");
            install(&paths, no_startup, watch_themes).map_err(|e| e.to_string())?;
            Ok(ExitCode::SUCCESS)
        }
        "launch" => {
            launch_visual(&paths).map_err(|e| e.to_string())?;
            Ok(ExitCode::SUCCESS)
        }
        "repair" => {
            repair(&paths).map_err(|e| e.to_string())?;
            Ok(ExitCode::SUCCESS)
        }
        "uninstall" => {
            uninstall(&paths).map_err(|e| e.to_string())?;
            Ok(ExitCode::SUCCESS)
        }
        "verify" => {
            let outcome = verify_live().map_err(|e| e.to_string())?;
            println!(
                "{}",
                serde_json::to_string_pretty(&outcome.results).unwrap_or_default()
            );
            if outcome.themed_count == 0 {
                eprintln!("[verify] ÉCHEC : #antigravity-custom-theme-active inactif.");
                return Ok(ExitCode::from(1));
            }
            if outcome.has_live_blur {
                eprintln!("[verify] ÉCHEC : règle backdrop-filter blur détectée.");
                return Ok(ExitCode::from(1));
            }
            if outcome.has_has_selector {
                eprintln!("[verify] ÉCHEC : sélecteur :has() détecté.");
                return Ok(ExitCode::from(1));
            }
            println!(
                "[verify] PASS : {}/{} page(s) stylisée(s) sur le port CDP {} (0 live blur, 0 :has()).",
                outcome.themed_count, outcome.total_count, outcome.port
            );
            Ok(ExitCode::SUCCESS)
        }
        "themes" => {
            let list = list_themes(&paths.themes_json).map_err(|e| e.to_string())?;
            println!("Presets Aura Studio ({}) :", list.len());
            for item in list {
                let mut tags = Vec::new();
                tags.push(if item.is_light { "clair" } else { "sombre" });
                tags.push(if item.has_video {
                    "vidéo"
                } else if item.has_wallpaper {
                    "image"
                } else {
                    "pur-css"
                });
                if item.has_sticker {
                    tags.push("ornement");
                }
                println!("  - {} [{}] — {}", item.name, tags.join(", "), item.concept);
            }
            Ok(ExitCode::SUCCESS)
        }
        other => Err(format!(
            "Commande inconnue '{other}'. Lancez 'aura-theme --help'."
        )),
    }
}

fn main() -> ExitCode {
    match run_cli() {
        Ok(code) => code,
        Err(err) => {
            eprintln!("[aura-theme] Erreur : {err}");
            ExitCode::from(1)
        }
    }
}
