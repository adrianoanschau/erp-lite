package br.senac.erplite.inventoryservice.service;

import java.io.IOException;
import java.io.InputStream;
import java.util.List;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.ObjectMapper;

import br.senac.erplite.inventoryservice.model.Stock;
import br.senac.erplite.inventoryservice.repository.StockRepository;

@Component
public class StockFixtureInitializer implements ApplicationRunner {
	private final StockRepository stockRepository;
	private final ObjectMapper objectMapper;
	private final Resource stockFixture;

	public StockFixtureInitializer(
			StockRepository stockRepository,
			ObjectMapper objectMapper,
			ResourceLoader resourceLoader) {
		this.stockRepository = stockRepository;
		this.objectMapper = objectMapper;
		this.stockFixture = resourceLoader.getResource("classpath:stocks.json");
	}

	@Override
	@Transactional
	public void run(ApplicationArguments args) {
		try (InputStream input = stockFixture.getInputStream()) {
			List<Stock> fixtureStocks = objectMapper.readValue(input, new TypeReference<>() {
			});
			fixtureStocks.stream()
					.filter(stock -> !stockRepository.containsProduct(stock.productId()))
					.forEach(stock -> stockRepository.adjustQuantity(stock.productId(), stock.quantity()));
		} catch (IOException exception) {
			throw new IllegalStateException("Could not load stock fixtures.", exception);
		}
	}
}
