package com.eatpay.api;

import com.eatpay.application.PlateController;
import com.eatpay.application.dtos.*;
import com.tfg.eatpay.application.dtos.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@RequestMapping("/plate")
@RestController
public class PlateRestController {
   private PlateController plateController;

   public PlateRestController(PlateController plateController) {
       this.plateController=plateController;
   }

    @PostMapping("")
    public void createPlate(@RequestBody PlateDTO plateDTO) {
        plateController.createPlate(plateDTO);
    }

    @PostMapping("/default")
    public PlateDTO createPlateDefault(@RequestBody PlateDTO plateDTO) {
        return plateController.createPlateByDefault(plateDTO);
    }
    //Obtiene todos los platos de un restaurante
    @GetMapping("/get/{restaurantId}")
    public List<PlateDTO> getAllPlatesByRestaurantId(@PathVariable String restaurantId) {
        return plateController.getAllPlatesByRestaurantId(restaurantId);
    }
    //Todos los platos de una orden
    @GetMapping("/get-cart/{orderId}")
    public List<PlateOrderDTO> getAllOrderPlates(@PathVariable String orderId) {
        return plateController.getAllOrderPlates(orderId);
    }
    //Todos los platos de un usuario, se quitan los platos que otro usuario le pagara
    @GetMapping("/get-all-plates-cart/{userId}/{restaurantId}/{tableId}")
    public List<PlateOrderDTO> getAllOrderPlatesByUserId(@PathVariable String userId,@PathVariable String restaurantId,@PathVariable String tableId) {
        return plateController.getAllOrderPlatesByUserId(userId,restaurantId,tableId);
    }
    //Todos los platos de una mesa excepto la del usuario o las que pagare de otro usuario
    @GetMapping("/get-all-table-plates/{userId}/{restaurantId}/{tableId}")
    public List<PlateOrderDTO> getAllTablePlatesExceptMyPlates(@PathVariable String userId,@PathVariable String restaurantId,@PathVariable String tableId) {
        return plateController.getAllTablePlatesExceptMyPlates(userId,restaurantId,tableId);
    }
    //Todos los platos que voy a pagar de otra persona
    @GetMapping("/get-all-other-paying-plates/{userId}/{restaurantId}/{tableId}")
    public List<PlateOrderDTO> getAllOtherPlatesImPaying(@PathVariable String userId,@PathVariable String restaurantId,@PathVariable String tableId) {
        return plateController.getAllOtherPlatesImPaying(userId,restaurantId,tableId);
    }
    //Cambia el usuario pagador de un plato
    @PostMapping("/change-pay-user/{plateOrderId}/{userId}")
    public void changePayUser(@PathVariable String plateOrderId,@PathVariable String userId) {
          plateController.changePayUser(plateOrderId,userId);
    }
    //Paga todos los platos de la lista de orderDTO
    @PostMapping("/pay-plates-ordered/{userId}/{tableId}")
    public UserDTO payPlatesOrdered(@RequestBody OrderDTO orderDTO, @PathVariable String userId, @PathVariable String tableId) {
         return plateController.payPlate(orderDTO,userId,tableId);
    }
    //Obtiene el plato de una orden
    @GetMapping("/get-order-plate/{id}")
    public OrderPlateDTO getOrderPlateById(@PathVariable String id ) {
       return plateController.getOrderPlateById(id);
    }
    //Obtiene el usuario a través de la id de un plato de un pedido
    @GetMapping("/get-user/{orderPlateId}")
    public UserDTO getUserByOrderPlateId(@PathVariable String orderPlateId ) {
        return plateController.getUserByOrderPlateId(orderPlateId);
    }
    //Obtiene todos los platos pedidos de una mesa
    @GetMapping("/get-new-by-table/{tableId}")
    public List<PlateOrderDTO> getAllNewTablePlates(@PathVariable String tableId) {
        return plateController.getAllNewTablePlates(tableId);
    }
    //Edita un plato
    @PostMapping("/edit")
    public PlateDTO editPlate(@RequestBody PlateDTO plateDTO) {
        return plateController.editPlate(plateDTO);
    }

}
