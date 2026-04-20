package com.example.exp9.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String name;

    private String description;

    @DecimalMin("0.0")
    @Column(nullable = false)
    private Double price;

    @Min(0)
    private Integer stock;

    private String category;

    public Product() {}

    public Product(String name, String description, Double price, Integer stock, String category) {
        this.name        = name;
        this.description = description;
        this.price       = price;
        this.stock       = stock;
        this.category    = category;
    }

    public Long    getId()                   { return id; }
    public void    setId(Long id)            { this.id = id; }
    public String  getName()                 { return name; }
    public void    setName(String n)         { this.name = n; }
    public String  getDescription()          { return description; }
    public void    setDescription(String d)  { this.description = d; }
    public Double  getPrice()                { return price; }
    public void    setPrice(Double p)        { this.price = p; }
    public Integer getStock()                { return stock; }
    public void    setStock(Integer s)       { this.stock = s; }
    public String  getCategory()             { return category; }
    public void    setCategory(String c)     { this.category = c; }
}
