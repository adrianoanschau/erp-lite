package br.senac.erplite.inventoryservice.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.senac.erplite.inventoryservice.dto.CreateStockMovementRequest;
import br.senac.erplite.inventoryservice.model.Stock;
import br.senac.erplite.inventoryservice.model.StockMovement;
import br.senac.erplite.inventoryservice.repository.StockRepository;

@Service
public class StockService {
	private final StockRepository stockRepository;

	public StockService(StockRepository stockRepository) {
		this.stockRepository = stockRepository;
	}

	public List<Stock> findAllStocks() {
		return stockRepository.findAll();
	}

	@Transactional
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
				"mov_" + UUID.randomUUID(),
				request.type(),
				request.productId(),
				request.quantity(),
				request.origin());
		stockRepository.saveMovement(movement);
		return movement;
	}
}
