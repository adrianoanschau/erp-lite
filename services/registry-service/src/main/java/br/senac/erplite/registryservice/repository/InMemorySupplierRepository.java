package br.senac.erplite.registryservice.repository;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Repository;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import br.senac.erplite.registryservice.model.Supplier;

@Repository
public class InMemorySupplierRepository implements SupplierRepository {
	private final List<Supplier> suppliers;

	public InMemorySupplierRepository(
			ObjectMapper objectMapper,
			@Value("classpath:suppliers.json") Resource fixture) {
		try (InputStream input = fixture.getInputStream()) {
			this.suppliers = List.copyOf(objectMapper.readValue(input, new TypeReference<>() {
			}));
		} catch (IOException exception) {
			throw new IllegalStateException("Could not load suppliers fixture.", exception);
		}
	}

	@Override
	public List<Supplier> findAll() {
		return suppliers;
	}
}
