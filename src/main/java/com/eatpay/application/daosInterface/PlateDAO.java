package com.eatpay.application.daosInterface;


import com.eatpay.application.dtos.OrderPlateDTO;
import com.eatpay.application.dtos.PlateDTO;
import com.eatpay.domain.Plate;

import java.util.List;


public interface PlateDAO {

    public PlateDTO createPlate(Plate plate);
    public PlateDTO getPlateById(String id);

    List<PlateDTO> getAllPlatesByRestaurantId(String restaurantId);

    List<OrderPlateDTO> getAllOrderPlateByOrderId(String orderId);

    List<OrderPlateDTO> getAllOrderPlateByUserId(String userId, String restaurantId, String tableId);

    List<OrderPlateDTO> getAllTableOrderPlates( String tableId);

    void changePayUser(String plateOrderId, String userId);

    void changePlateState(String id, String state);

    OrderPlateDTO getOrderPlateById(String plateOrderId);

    void setDatePayment(String id, String valueOf);

    String getMenuIdByRestaurantId(String restaurant_id);

    String getCategoryIdByRestaurantId(String restaurant_id);

    PlateDTO editPlate(Plate plate);
}
