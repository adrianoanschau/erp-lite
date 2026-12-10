package br.senac.erplite.registry_service.repository;

import br.senac.erplite.registry_service.model.Customer;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Repository;

import java.io.IOException;
import java.util.List;

@Repository
public class CustomerRepository {

    private final ObjectMapper objectMapper;

    public CustomerRepository(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public List<Customer> findAll() {
        try {
            return objectMapper.readValue(
                new ClassPathResource("customers.json").getInputStream(),
                new TypeReference<List<Customer>>() {}
            );
        } catch (IOException e) {
            throw new RuntimeException("Error reading customers.json", e);
        }
    }
}