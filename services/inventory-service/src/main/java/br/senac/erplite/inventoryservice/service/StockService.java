package br.senac.erplite.inventoryservice.service;

import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

import br.senac.erplite.inventoryservice.dto.CreateStockMovementRequest;
import br.senac.erplite.inventoryservice.model.Stock;
import br.senac.erplite.inventoryservice.model.StockMovement;
import br.senac.erplite.inventoryservice.repository.InMemoryStockRepository;

@Service
public class StockService {
	private final InMemoryStockRepository stockRepository;
	private final AtomicLong movementSequence = new AtomicLong();

	public StockService(InMemoryStockRepository stockRepository) {
		this.stockRepository = stockRepository;
	}

	public List<Stock> findAllStocks() {
		return stockRepository.findAll();
	}

	public synchronized StockMovement createMovement(CreateStockMovementRequest request) {
		int change = switch (request.type()) {
			case "in" -> request.quantity();
			case "out" -> -request.quantity();
			default -> throw new IllegalArgumentException("Unsupported stock movement type.");
		};

		if (change < 0 && stockRepository.quantityFor(request.productId()) < request.quantity()) {
			throw new InsufficientStockException(request.productId());
		}

		stockRepository.adjustQuantity(request.productId(), change);
		StockMovement movement = new StockMovement(
				"mov_" + movementSequence.incrementAndGet(),
				request.type(),
				request.productId(),
				request.quantity(),
				request.origin());
		stockRepository.saveMovement(movement);
		return movement;
	}
}
