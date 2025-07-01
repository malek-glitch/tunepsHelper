// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

// Import from the *plugins* directly
use tauri_plugin_dialog::DialogExt; // For the FileDialogBuilder, it's often a method on the app handle or context
use tauri::command;
use tauri_plugin_fs::FsExt; // For file operations
use std::path::PathBuf; // We'll need PathBuf for the file path


fn main() {
    tauri::Builder::default()
        // Initialize the plugins! This is vital for them to be available.
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}