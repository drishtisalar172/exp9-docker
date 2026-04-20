package com.example.exp9.service;

import com.example.exp9.model.Product;
import com.example.exp9.repository.ProductRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository repo;

    public ProductService(ProductRepository repo) { this.repo = repo; }

    public List<Product> getAll()            { return repo.findAll(); }
    public Product       getById(Long id)    { return repo.findById(id).orElseThrow(); }
    public Product       create(Product p)   { return repo.save(p); }
    public void          delete(Long id)     { repo.deleteById(id); }

    public Product update(Long id, Product updated) {
        Product p = getById(id);
        p.setName(updated.getName());
        p.setDescription(updated.getDescription());
        p.setPrice(updated.getPrice());
        p.setStock(updated.getStock());
        p.setCategory(updated.getCategory());
        return repo.save(p);
    }
}
