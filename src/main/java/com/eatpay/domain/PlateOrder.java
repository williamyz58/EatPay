package com.eatpay.domain;

import com.eatpay.application.dtos.PlateOrderDTO;

public class PlateOrder {
    private String id;
    private Plate plate;
    private String qty;
    private String item_price;


    public PlateOrder() {
    }

    public PlateOrder(PlateOrderDTO plateOrderDTO) {
        this.id=plateOrderDTO.getId();
        this.plate=new Plate(plateOrderDTO.getPlate());
        this.qty=plateOrderDTO.getQty();
        this.item_price=plateOrderDTO.getItem_price();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public Plate getPlate() {
        return plate;
    }

    public void setPlate(Plate plate) {
        this.plate = plate;
    }

    public String getQty() {
        return qty;
    }

    public void setQty(String qty) {
        this.qty = qty;
    }

    public String getItem_price() {
        return item_price;
    }

    public void setItem_price(String item_price) {
        this.item_price = item_price;
    }
}
