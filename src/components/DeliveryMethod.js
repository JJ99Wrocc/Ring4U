import React, { useContext, useState } from "react";
import '../css/index.css';
import { CartContext } from "./CartContext";
import { OrderContext } from "./OrderContext";
import InPostMap from "./InPostMap";
import DhlMap from "./DhlMap";



const DeliveryMethod = ({ onSelect }) => {

  const { selectedProducts } = useContext(CartContext);
  const { updateOrderData, orderData } = useContext(OrderContext);


  const [selectedDelivery, setSelectedDelivery] = useState(null);




  const totalCost = selectedProducts.reduce((sum, product) => {

    if (!product.selected) return sum;

    const numericPrice = parseFloat(
      product.price.toString().replace(/[^\d.]/g, "")
    );

    return sum + numericPrice * (product.amount || 1);

  }, 0);



const handleSelect = (method) => {
    setSelectedDelivery(method);

    const isCourier =
      method === "kurier-inpost" || method === "kurier-dhl";

    const deliveryPayload = {
      method: method,
      pickupPoint: isCourier
        ? null
        : orderData.deliveryMethod?.pickupPoint || null,
    };

    updateOrderData("deliveryMethod", deliveryPayload);

    if (onSelect) {
      onSelect(deliveryPayload);
    }
  };


const getDeliveryPrice = (method) => {
    if (totalCost === 0) return "0.00 zł";
    if (totalCost >= 198) return "Za darmo";

    const prices = {
      inpost: "11.49 zł",
      dhl: "9.90 zł",
      "kurier-inpost": "14.49 zł",
      "kurier-dhl": "19.99 zł"
    };

    return prices[method] || "0.00 zł";
  };


  return (

    <div className="delivery-box" aria-live="polite">



      <div

        className={`ui segment first-delivery-box delivery-boxes ${
          selectedDelivery === "inpost" ? "selected" : ""
        }`}

        onClick={() => handleSelect("inpost")}

        role="button"

        tabIndex={0}

        aria-pressed={selectedDelivery === "inpost"}

        aria-label={`Wybierz dostawę do paczkomatu Inpost, cena: ${getDeliveryPrice("inpost")}`}

        onKeyDown={(e) => e.key === "Enter" && handleSelect("inpost")}

      >


        <p>Paczkomat InPost (dostawa 1–2 dni robocze)</p>



        {selectedDelivery === "inpost" && (

          <InPostMap

            onSelectPoint={(point)=>{


              const delivery = {

                method:"inpost",

                pickupPoint:{

                  id: point.id,

                  name: point.name,

                  address: point.address,

                  lat: point.lat,

                  lng: point.lng,

                  carrier:"inpost"

                }

              };



              console.log(
                "WYBRANY PACZKOMAT:",
                point
              );


              console.log(
                "DELIVERY SAVE:",
                delivery
              );





              updateOrderData(
                "deliveryMethod",
                delivery
              );



              if(onSelect){

                onSelect(delivery);

              }


            }}

          />

        )}



        <p>{getDeliveryPrice("inpost")}</p>


        <span className="delivery-flag">

          <i className="fa-solid fa-truck"></i>

        </span>


      </div>






      <div

        className={`ui segment second-delivery-box delivery-boxes ${
          selectedDelivery === "dhl" ? "selected" : ""
        }`}

        onClick={() => handleSelect("dhl")}

      >


        <p>Paczkomat DHL (dostawa 1–2 dni robocze)</p>



        {selectedDelivery === "dhl" && (

          <DhlMap

            onSelectPoint={(point)=>{


              const delivery = {

                method:"dhl",

                pickupPoint:{

                  id: point.id,

                  name: point.name,

                  address: point.address,

                  lat: point.lat,

                  lng: point.lng,

                  carrier:"dhl"

                }

              };



              console.log(
                "WYBRANY DHL:",
                point
              );


              console.log(
                "DELIVERY SAVE:",
                delivery
              );
           



              updateOrderData(
                "deliveryMethod",
                delivery
              );



              if(onSelect){

                onSelect(delivery);

              }


            }}

          />

        )}



        <p>{getDeliveryPrice("dhl")}</p>


        <span className="delivery-flag">

          <i className="fa-solid fa-house-flag"></i>

        </span>


      </div>






      <div

        className={`ui segment third-delivery-box delivery-boxes ${
          selectedDelivery === "kurier-inpost" ? "selected" : ""
        }`}

        onClick={() => handleSelect("kurier-inpost")}

      >

        <p>Dostawa kurierska InPost</p>

        <p>{getDeliveryPrice("kurier-inpost")}</p>


        <span className="delivery-flag">

          <i className="fa-solid fa-store"></i>

        </span>


      </div>





<div
        className={`ui segment third-delivery-box delivery-boxes ${
          selectedDelivery === "kurier-dhl" ? "selected" : ""
        }`}
        style={{ position: "relative", zIndex: 2 }}
        onClick={() => {
          console.log("KLIK DHL");
          handleSelect("kurier-dhl");
        }}
      >
        <p>Dostawa kurierska do domu</p>
        <p>{getDeliveryPrice("kurier-dhl")}</p>
        <span className="delivery-flag">
          <i className="fa-solid fa-store"></i>
        </span>
      </div>



    </div>

  );

};



export default DeliveryMethod;