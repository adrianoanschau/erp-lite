package br.senac.erplite.registryservice.repository;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Repository;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import br.senac.erplite.registryservice.model.Product;

@Repository
public class InMemoryProductRepository implements ProductRepository {
	private final List<Product> products;

	public InMemoryProductRepository(
			ObjectMapper objectMapper,
			@Value("classpath:products.json") Resource fixture) {
		try (InputStream input = fixture.getInputStream()) {
			this.products = List.copyOf(objectMapper.readValue(input, new TypeReference<>() {
			}));
		} catch (IOException exception) {
			throw new IllegalStateException("Could not load products fixture.", exception);
		}
	}

	@Override
	public List<Product> findAll() {
		return products;
	}
}
