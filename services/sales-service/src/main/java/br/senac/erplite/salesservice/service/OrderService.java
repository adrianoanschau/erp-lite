package br.senac.erplite.salesservice.service;

import java.util.List;

import org.springframework.stereotype.Service;

import br.senac.erplite.salesservice.model.Order;
import br.senac.erplite.salesservice.repository.OrderRepository;

@Service
public class OrderService {
	private final OrderRepository orderRepository;

	public OrderService(OrderRepository orderRepository) {
		this.orderRepository = orderRepository;
	}

	public List<Order> findAll() {
		return orderRepository.findAll();
	}

	public Order findById(String id) {
		return orderRepository.findById(id)
				.orElseThrow(() -> new OrderNotFoundException(id));
	}
}
