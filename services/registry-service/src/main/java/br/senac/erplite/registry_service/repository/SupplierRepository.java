package br.senac.erplite.registry_service.repository;

import br.senac.erplite.registry_service.model.Supplier;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.util.List;

@Repository
public class SupplierRepository {

    private final ObjectMapper objectMapper;

    public SupplierRepository(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public List<Supplier> findAll() {
        try {
            return objectMapper.readValue(
                new ClassPathResource("suppliers.json").getInputStream(),
                new TypeReference<List<Supplier>>() {}
            );
        } catch (IOException e) {
            throw new RuntimeException("Error reading suppliers.json", e);
        }
    }
}

