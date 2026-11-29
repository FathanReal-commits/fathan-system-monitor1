// Prevent an additional console window on Windows in release mode.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {

    // Start the Tauri application using our Rust library.
    fathan_system_monitor_lib::run()
}