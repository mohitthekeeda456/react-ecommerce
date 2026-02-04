import  dayjs  from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money";
export function DeliveryOptions({ deliveryOptions, cartItem ,loadCart }) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = "FREE Shipping";

        if (deliveryOption.priceCents > 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)}-shipping`;
        }
        
        const updateDeliveryOption =  async()=>{
          await axios.post(`/api/cart-items/${cartItem.productId}`,{
            deliveryOptionId:deliveryOption.Id
          });
          await loadCart();
        };

        return (
          <div key={deliveryOption.Id} className="delivery-option" onClick={updateDeliveryOption} >
            
            <input
              type="radio"
              checked={deliveryOption.Id === cartItem.deliveryOptionId}
              onChange={updateDeliveryOption}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd,MMMM,D",
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
