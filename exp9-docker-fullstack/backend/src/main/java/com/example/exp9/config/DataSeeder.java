package com.example.exp9.config;

import com.example.exp9.model.Product;
import com.example.exp9.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(ProductRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.save(new Product("MacBook Pro 14\"",   "Apple M3 Pro, 18GB RAM",   1999.99, 15,  "Electronics"));
                repo.save(new Product("Mechanical Keyboard","Cherry MX Red switches",    129.99,  42,  "Peripherals"));
                repo.save(new Product("4K Monitor 27\"",    "IPS, 144Hz, USB-C",         449.99,  28,  "Electronics"));
                repo.save(new Product("Ergonomic Chair",    "Lumbar support, adjustable",349.00,  10,  "Furniture"));
                repo.save(new Product("USB-C Hub 10-in-1", "HDMI, SD, Ethernet",          59.99,  75,  "Peripherals"));
                repo.save(new Product("Standing Desk",      "Electric height adjustable", 599.00,  8,   "Furniture"));
                System.out.println("✅ Seeded 6 products");
            }
        };
    }
}
