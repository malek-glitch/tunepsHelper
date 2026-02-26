// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

// Import from the *plugins* directly
use std::path::PathBuf;
use tauri::command;
use tauri_plugin_dialog::DialogExt; // For the FileDialogBuilder, it's often a method on the app handle or context
use tauri_plugin_fs::FsExt; // For file operations // We'll need PathBuf for the file path
mod trial;

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_updater::Builder::new().build())
        .invoke_handler(tauri::generate_handler![trial::trial_days_remaining,]) // Register the command to check trial days remaining
        // Initialize the plugins! This is vital for them to be available.
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
