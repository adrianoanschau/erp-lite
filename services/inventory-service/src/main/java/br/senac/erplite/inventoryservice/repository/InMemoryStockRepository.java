package br.senac.erplite.inventoryservice.repository;

import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Repository;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import br.senac.erplite.inventoryservice.model.Stock;
import br.senac.erplite.inventoryservice.model.StockMovement;

@Repository
@Profile("memory")
public class InMemoryStockRepository implements StockRepository {
	private final Map<String, Stock> stocks = new LinkedHashMap<>();
	private final List<StockMovement> movements = new ArrayList<>();

	public InMemoryStockRepository(
			ObjectMapper objectMapper,
			@Value("classpath:stocks.json") Resource stockFixture) {
		try (InputStream input = stockFixture.getInputStream()) {
			List<Stock> fixtureStocks = objectMapper.readValue(input, new TypeReference<>() {
			});
			fixtureStocks.forEach(stock -> stocks.put(stock.productId(), stock));
		} catch (IOException exception) {
			throw new IllegalStateException("Could not load stock fixtures.", exception);
		}
	}

	public synchronized List<Stock> findAll() {
		return List.copyOf(stocks.values());
	}

	public synchronized int quantityFor(String productId) {
		return Optional.ofNullable(stocks.get(productId))
				.map(Stock::quantity)
				.orElse(0);
	}

	@Override
	public synchronized boolean containsProduct(String productId) {
		return stocks.containsKey(productId);
	}

	public synchronized Stock adjustQuantity(String productId, int change) {
		Stock updatedStock = new Stock(productId, quantityFor(productId) + change);
		stocks.put(productId, updatedStock);
		return updatedStock;
	}

	public synchronized void saveMovement(StockMovement movement) {
		movements.add(movement);
	}
}
