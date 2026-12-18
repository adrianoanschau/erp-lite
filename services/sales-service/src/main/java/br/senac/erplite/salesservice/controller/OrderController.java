package br.senac.erplite.salesservice.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.senac.erplite.salesservice.dto.ItemsResponse;
import br.senac.erplite.salesservice.model.Order;
import br.senac.erplite.salesservice.service.OrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

@RestController
@RequestMapping("/orders")
public class OrderController {
	private final OrderService orderService;

	public OrderController(OrderService orderService) {
		this.orderService = orderService;
	}

	@Operation(summary = "Lista os pedidos")
	@ApiResponse(responseCode = "200", description = "Pedidos")
	@GetMapping
	public ItemsResponse<Order> findAll() {
		return new ItemsResponse<>(orderService.findAll());
	}

	@Operation(summary = "Busca um pedido pelo id")
	@ApiResponse(responseCode = "200", description = "Pedido encontrado")
	@ApiResponse(responseCode = "404", description = "Pedido não encontrado")
	@GetMapping("/{id}")
	public Order findById(@PathVariable String id) {
		return orderService.findById(id);
	}
}
