fn main() {
    // Store simulated hardware readings.
    let mut cpu_usage: f64 = 24.5;
    let mut ram_usage: f64 = 45.0;

    // Simulate changes in hardware usage.
    cpu_usage = 35.2;
    ram_usage = 48.5;

    // Display the readings.
    println!("CPU Usage: {}%", cpu_usage);
    println!("RAM Usage: {}%", ram_usage);
}