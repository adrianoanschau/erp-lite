package br.senac.erplite.registryservice.repository;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Repository;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import br.senac.erplite.registryservice.model.Customer;

@Repository
public class InMemoryCustomerRepository implements CustomerRepository {
	private final List<Customer> customers;

	public InMemoryCustomerRepository(
			ObjectMapper objectMapper,
			@Value("classpath:customers.json") Resource fixture) {
		try (InputStream input = fixture.getInputStream()) {
			this.customers = List.copyOf(objectMapper.readValue(input, new TypeReference<>() {
			}));
		} catch (IOException exception) {
			throw new IllegalStateException("Could not load customers fixture.", exception);
		}
	}

	@Override
	public List<Customer> findAll() {
		return customers;
	}
}
