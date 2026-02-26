// src-tauri/src/trial.rs

use chrono::{DateTime, Duration, Utc};
use directories::ProjectDirs;
use dirs;
use std::env;
use std::fs::File;
use std::io::Write;
use std::{fs, path::PathBuf};

pub fn get_trial_file_path() -> PathBuf {
    let mut home_dir = dirs::home_dir().expect("Could not get home directory");
    home_dir.push(".tuneps helper"); // hidden folder
    std::fs::create_dir_all(&home_dir).expect("Failed to create hidden dir");
    home_dir.push("info.json");
    home_dir
}

pub fn create_trial_file_if_missing(path: &PathBuf) {
    if !path.exists() {
        let now = Utc::now().to_rfc3339();
        let mut file = File::create(path).expect("Failed to create trial file");
        file.write_all(now.as_bytes())
            .expect("Failed to write trial date");
    }
}

/// Returns number of remaining days in the trial (0 if expired)
#[tauri::command]
pub fn trial_days_remaining() -> i64 {
    let path = get_trial_file_path();
    create_trial_file_if_missing(&path);

    if let Ok(date_str) = fs::read_to_string(&path) {
        if let Ok(install_date) = DateTime::parse_from_rfc3339(&date_str) {
            let now = Utc::now();
            let duration = now.signed_duration_since(install_date.with_timezone(&Utc));
            let remaining = 30 - duration.num_days();
            return remaining.max(0); // never negative
        }
    }

    0 // corrupted or unreadable file = trial expired
}
