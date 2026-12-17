
package br.senac.erplite.sales.controller;

import br.senac.erplite.sales.model.Order;
import br.senac.erplite.sales.service.OrderService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.List;

// informa ao spring que essa classe recebe requisições HTTP e retorna dados JSON
@RestController

// define o caminho
@RequestMapping("/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // cria o swagger get
    @GetMapping
    public List<Order> listarPedidos() throws IOException {
       // chama o service para listar os pedidos
        return orderService.listarPedidos();
    }

    //criando a rota para buscar pelo id
    @GetMapping("/{id}")
    //Path recebe o ID informado e buscarPedidoPorId chama o service
    public Order buscarPedidoPorId(@PathVariable String id) throws IOException {

        return orderService.buscarPedidoPorId(id)
            // .orElseThrow pra caso não achar o pedido, laça uma exceção
            .orElseThrow(() -> new ResponseStatusException(
              
               // Retorna HTTP 404(não encontrado)
                HttpStatus.NOT_FOUND,
                "Pedido não encontrado"
            ));
    }
}
