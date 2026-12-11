package br.senac.erplite.inventoryservice.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.io.IOException;
import java.util.Map;
import java.util.stream.Collectors;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

import tools.jackson.databind.ObjectMapper;

import br.senac.erplite.inventoryservice.dto.CreateStockMovementRequest;
import br.senac.erplite.inventoryservice.repository.InMemoryStockRepository;

class StockServiceTests {
	private InMemoryStockRepository stockRepository;
	private StockService stockService;

	@BeforeEach
	void setUp() throws IOException {
		stockRepository = new InMemoryStockRepository(
				new ObjectMapper(),
				new ClassPathResource("stocks.json"));
		stockService = new StockService(stockRepository);
	}

	@Test
	void loadsStockFixtures() {
		Map<String, Integer> quantities = stockService.findAllStocks().stream()
				.collect(Collectors.toMap(stock -> stock.productId(), stock -> stock.quantity()));

		assertEquals(Map.of("prd_pao", 120, "prd_cafe", 40, "prd_leite", 15), quantities);
	}

	@Test
	void movementInAddsQuantityForAnUnknownProduct() {
		stockService.createMovement(new CreateStockMovementRequest("in", "prd_novo", 8, "purchase"));

		assertEquals(8, stockRepository.quantityFor("prd_novo"));
	}

	@Test
	void movementOutReducesQuantityWhenStockIsSufficient() {
		stockService.createMovement(new CreateStockMovementRequest("out", "prd_leite", 5, "sale"));

		assertEquals(10, stockRepository.quantityFor("prd_leite"));
	}

	@Test
	void movementOutDoesNotChangeStockWhenQuantityIsInsufficient() {
		assertThrows(
				InsufficientStockException.class,
				() -> stockService.createMovement(
						new CreateStockMovementRequest("out", "prd_leite", 16, "sale")));

		assertEquals(15, stockRepository.quantityFor("prd_leite"));
	}
}
