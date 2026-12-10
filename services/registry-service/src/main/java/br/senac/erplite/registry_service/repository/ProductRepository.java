package br.senac.erplite.registry_service.repository;

import br.senac.erplite.registry_service.model.Product;
import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.util.List;

@Repository
public class ProductRepository {

    private final ObjectMapper objectMapper;

    public ProductRepository(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public List<Product> findAll() {
        try {
            return objectMapper.readValue(
                new ClassPathResource("products.json").getInputStream(),
                new TypeReference<List<Product>>() {}
            );
        } catch (IOException e) {
            throw new RuntimeException("Error reading products.json", e);
        }
    }
}