package br.senac.erplite.salesservice.repository;

import java.io.IOException;
import java.io.InputStream;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Repository;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import br.senac.erplite.salesservice.model.Order;

@Repository
public class InMemoryOrderRepository implements OrderRepository {
	private final Map<String, Order> orders = new LinkedHashMap<>();

	public InMemoryOrderRepository(
			ObjectMapper objectMapper,
			@Value("classpath:orders.json") Resource fixture) {
		try (InputStream input = fixture.getInputStream()) {
			List<Order> fixtureOrders = objectMapper.readValue(input, new TypeReference<>() {
			});
			fixtureOrders.forEach(order -> orders.put(order.id(), order));
		} catch (IOException exception) {
			throw new IllegalStateException("Could not load orders fixture.", exception);
		}
	}

	@Override
	public List<Order> findAll() {
		return List.copyOf(orders.values());
	}

	@Override
	public Optional<Order> findById(String id) {
		return Optional.ofNullable(orders.get(id));
	}
}
