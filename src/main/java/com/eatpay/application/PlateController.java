package com.eatpay.application;

import com.eatpay.application.daosInterface.*;
import com.eatpay.application.dtos.*;
import com.eatpay.application.exception.AlreadyPayedException;
import com.tfg.eatpay.application.daosInterface.*;
import com.tfg.eatpay.application.dtos.*;
import com.eatpay.domain.Plate;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;

@Service
public class PlateController {
	private UserDAO userDAO;
	private RestaurantDAO restaurantDAO;
	private TableDAO tableDAO;
	private PlateDAO plateDAO;
	private OrderDAO orderDAO;


	public PlateController(UserDAO userDAO, RestaurantDAO restaurantDAO, TableDAO tableDAO, PlateDAO plateDAO, OrderDAO orderDAO) {
		this.userDAO = userDAO;
		this.restaurantDAO = restaurantDAO;
		this.tableDAO = tableDAO;
		this.plateDAO = plateDAO;
		this.orderDAO = orderDAO;
	}

	public void createPlate(PlateDTO plateDTO) {
		plateDAO.createPlate(new Plate(plateDTO));
	}

	public PlateDTO createPlateByDefault(PlateDTO plateDTO) {
		String menu_id=plateDAO.getMenuIdByRestaurantId(plateDTO.getRestaurant_id());
		String category_id=plateDAO.getCategoryIdByRestaurantId(plateDTO.getRestaurant_id());
		return plateDAO.createPlate(new Plate(plateDTO,menu_id,category_id));
	}

    public List<PlateDTO> getAllPlatesByRestaurantId(String restaurantId) {
		return plateDAO.getAllPlatesByRestaurantId(restaurantId);
    }

    public List<PlateOrderDTO> getAllOrderPlates(String orderId) {
		List<OrderPlateDTO>orderPlates=plateDAO.getAllOrderPlateByOrderId(orderId);
		List<PlateOrderDTO> cart=new ArrayList<>();
		for (OrderPlateDTO order:orderPlates) {
			cart.add(new PlateOrderDTO(order.getId(),plateDAO.getPlateById(order.getPlate_id()),order.getQty(),order.getItem_price()));
		}
		return cart;
    }

	public List<PlateOrderDTO> getAllOrderPlatesByUserId(String userId, String restaurantId, String tableId) {
		List<OrderPlateDTO>orderPlates=plateDAO.getAllOrderPlateByUserId(userId,restaurantId,tableId);
		List<PlateOrderDTO> cart=new ArrayList<>();
		for (OrderPlateDTO order:orderPlates) {
			if (order.getUser_pay()==null)//excluimos los platos que pagara otro usuario
			cart.add(new PlateOrderDTO(order.getId(),plateDAO.getPlateById(order.getPlate_id()),order.getQty(),order.getItem_price()));
		}
		return cart;
	}

	public List<PlateOrderDTO> getAllTablePlatesExceptMyPlates(String userId, String restaurantId, String tableId) {
		List<OrderPlateDTO>orderPlates=plateDAO.getAllTableOrderPlates( tableId);
		List<PlateOrderDTO> cart=new ArrayList<>();
		for (OrderPlateDTO order:orderPlates) {
			if (!order.getUser_id().equals(userId)){//excluimos los platos que hemos pedido
				if (order.getUser_pay()!=null){
					if (!order.getUser_pay().equals(userId)){//excluimos aquellos que somos pagadores
						cart.add(new PlateOrderDTO(order.getId(),plateDAO.getPlateById(order.getPlate_id()),order.getQty(),order.getItem_price()));
					}
				}
				else cart.add(new PlateOrderDTO(order.getId(),plateDAO.getPlateById(order.getPlate_id()),order.getQty(),order.getItem_price()));

			}
			else if (order.getUser_pay()!=null){
				if (order.getUser_id()!=order.getUser_pay())//añadimos aquellos que hemos pedido pero nos lo pagan otros
					cart.add(new PlateOrderDTO(order.getId(),plateDAO.getPlateById(order.getPlate_id()),order.getQty(),order.getItem_price()));
			}
		}
		return cart;
	}

	public List<PlateOrderDTO> getAllOtherPlatesImPaying(String userId, String restaurantId, String tableId) {
		List<OrderPlateDTO>orderPlates=plateDAO.getAllTableOrderPlates(tableId);
		List<PlateOrderDTO> cart=new ArrayList<>();
		for (OrderPlateDTO order:orderPlates) {
			if (order.getUser_pay()!=null){
				if (order.getUser_pay().equals(userId)){//añadimmos aquellos que sommos pagadores
					cart.add(new PlateOrderDTO(order.getId(),plateDAO.getPlateById(order.getPlate_id()),order.getQty(),order.getItem_price()));
				}
			}
		}
		return cart;
	}

	public void changePayUser(String plateOrderId, String userId) {
		OrderPlateDTO orderPlateDTO=plateDAO.getOrderPlateById(plateOrderId);
		if (orderPlateDTO.getUser_id().equals(userId))plateDAO.changePayUser(plateOrderId,"null");
		else plateDAO.changePayUser(plateOrderId,userId);
	}

	private boolean checkAllPlatesPayedForOrder(String userId){//coger todas las ordenes de una persona, recorrer las ordenes y de cada order coger todos los platos y de cada plato ver si esta pagado
		for (OrderDTO order: orderDAO.getAllOrdersByUserId(userId)){
			for (OrderPlateDTO orderPlateDTO: plateDAO.getAllOrderPlateByOrderId(order.getId())){
				if (orderPlateDTO.getState().equals("NEW")){
					return false;
				}
			}
		}
		return true;
	}

	public void changePlateOrderState(PlateOrderDTO plate,String state) {
		plateDAO.changePlateState(plate.getId(),state);

	}

	public OrderPlateDTO getOrderPlateById(String id) {
		return plateDAO.getOrderPlateById(id);
	}

	public UserDTO getUserByOrderPlateId(String orderPlateId) {
		OrderPlateDTO orderPlateDTO=plateDAO.getOrderPlateById(orderPlateId);
		return userDAO.getUserById(Integer.parseInt(orderPlateDTO.getUser_id()));
	}

	public UserDTO payPlate(OrderDTO orderDTO, String userId,String tableId) {

		java.sql.Timestamp ourJavaDateObject = new java.sql.Timestamp(Calendar.getInstance().getTime().getTime());
		for (PlateOrderDTO plate:orderDTO.getPlates()) {
 			if(plateDAO.getOrderPlateById(plate.getId()).getState().equals("PAYED"))throw new AlreadyPayedException(plate.getId());
			changePlateOrderState(plate,"PAYED");
			plateDAO.setDatePayment(plate.getId(),String.valueOf(ourJavaDateObject));
		}
		if (checkAllPlatesPayedForOrder(userId)){
			for (OrderDTO order: orderDAO.getAllOrdersByUserId(userId)){
				orderDAO.changeOrderState(order.getId(),"PAYED");
			}
		}
		userDAO.setTableAndRestaurantToNull(userId);
		TableDTO tableDTO=tableDAO.getTableById((tableId));
		if (tableDTO.getCapacity_occupied()<=0){
			tableDAO.setCapacityOcuppiedAndState(tableId,0,"AVAILABLE");
		}
 		else if (tableDTO.getCapacity_occupied()-1==0){//free table
			tableDAO.setCapacityOcuppiedAndState(tableId,0,"AVAILABLE");
		}
		else if (tableDTO.getCapacity_occupied()>0)tableDAO.setCapacityOcuppied(tableId,tableDTO.getCapacity_occupied()-1);

		return userDAO.getUserById(Integer.parseInt(userId));

	}

	public List<PlateOrderDTO> getAllNewTablePlates(String tableId) {
		List<OrderPlateDTO>orderPlates=plateDAO.getAllTableOrderPlates(tableId);
		List<PlateOrderDTO> cart=new ArrayList<>();
		for (OrderPlateDTO order:orderPlates) {
			int index=0;
			boolean exist=false;
			for (PlateOrderDTO cartC:cart){//miramos si en el cart a devolver ya existe el plato
				if (cartC.getPlate().getId().equals(order.getPlate_id())){//si existe solamente sumamos la cantidad
					cart.get(index).setQty(String.valueOf(Integer.parseInt(cart.get(index).getQty())+Integer.parseInt(order.getQty())));
					exist=true;
					break;
				}
				index++;
			}
			if (!exist) cart.add(new PlateOrderDTO(order.getId(),plateDAO.getPlateById(order.getPlate_id()),order.getQty(),order.getItem_price()));//si no existe, añadimos el plato
		}
		return cart;
	}

	public PlateDTO editPlate(PlateDTO plateDTO) {
		return plateDAO.editPlate(new Plate(plateDTO));
	}
}
