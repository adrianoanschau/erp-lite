package br.senac.erplite.inventoryservice.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.senac.erplite.inventoryservice.dto.CreateStockMovementRequest;
import br.senac.erplite.inventoryservice.dto.StockListResponse;
import br.senac.erplite.inventoryservice.dto.StockMovementResponse;
import br.senac.erplite.inventoryservice.dto.StockResponse;
import br.senac.erplite.inventoryservice.model.Stock;
import br.senac.erplite.inventoryservice.model.StockMovement;
import br.senac.erplite.inventoryservice.service.StockService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

@Validated
@RestController
@RequestMapping
public class StockController {
	private final StockService stockService;

	public StockController(StockService stockService) {
		this.stockService = stockService;
	}

	@Operation(summary = "Lista os saldos de estoque por produto")
	@ApiResponse(responseCode = "200", description = "Saldos de estoque")
	@GetMapping("/stocks")
	public StockListResponse listStocks() {
		List<StockResponse> items = stockService.findAllStocks().stream()
				.map(this::toStockResponse)
				.toList();
		return new StockListResponse(items);
	}

	@Operation(summary = "Registra uma entrada ou saída de estoque")
	@ApiResponse(responseCode = "201", description = "Movimento registrado")
	@ApiResponse(responseCode = "400", description = "Dados inválidos")
	@ApiResponse(responseCode = "409", description = "Saldo insuficiente")
	@PostMapping("/stock-movements")
	public ResponseEntity<StockMovementResponse> createMovement(
			@RequestBody @jakarta.validation.Valid CreateStockMovementRequest request) {
		StockMovement movement = stockService.createMovement(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(toMovementResponse(movement));
	}

	private StockResponse toStockResponse(Stock stock) {
		return new StockResponse(stock.productId(), stock.quantity());
	}

	private StockMovementResponse toMovementResponse(StockMovement movement) {
		return new StockMovementResponse(
				movement.id(),
				movement.type(),
				movement.productId(),
				movement.quantity(),
				movement.origin());
	}
}
