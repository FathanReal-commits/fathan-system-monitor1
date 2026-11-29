// Learn more about Tauri commands:
// https://tauri.app/develop/calling-rust/

// This macro makes the function available as a Tauri command.
#[tauri::command]
fn greet(name: &str) -> String {

    // format! creates a formatted String.
    format!("Hello, {}! You've been greeted from Rust!", name)
}

// Allows Tauri to use this entry point on mobile platforms.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {

    // Create and configure the Tauri application.
    tauri::Builder::default()

        // Register the opener plugin.
        .plugin(tauri_plugin_opener::init())

        // Register greet so the frontend can call it.
        .invoke_handler(tauri::generate_handler![greet])

        // Start the application.
        .run(tauri::generate_context!())

        // Display an error if startup fails.
        .expect("error while running tauri application");
}

