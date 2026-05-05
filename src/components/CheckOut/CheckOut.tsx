"use client";
import { checkoutHandlerAction } from "@/actions/checout.action";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckoutResponse, ShippingAddressInterface } from "@/interfaces/checkoutInterface";
import { useRef } from "react";

function CheckOut({ cartId }: { cartId: string }) {
  
  const city = useRef<HTMLInputElement | null>(null);
  const details = useRef<HTMLInputElement | null>(null);
  const phone = useRef<HTMLInputElement | null>(null);


  async function checkoutHandler() {
    const shippingAddress = {
      city: city.current?.value,
      details: details.current?.value,
      phone: phone.current?.value,
    }
    const response: CheckoutResponse = await checkoutHandlerAction(cartId, shippingAddress as ShippingAddressInterface)
    if (response.status === "success") {
      window.location.href =  response.session.url
    }
  }


  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <button className="block text-center w-full py-2 px-3 bg-black text-white rounded-md cursor-pointer hover:bg-gray-800 mb-3">
            Proceed To Checkout
          </button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-sm">

          <DialogHeader>
            <DialogTitle>Add Address</DialogTitle>
            <DialogDescription>
              Add a shipping address for your deliveries.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Field>
              <Label htmlFor="city">City</Label>
              <Input ref={city} id="city" name="city" />
            </Field>
            <Field>
              <Label htmlFor="details">Details</Label>
              <Input ref={details} id="details" name="details" />
            </Field>
            <Field>
              <Label htmlFor="phone">Phone</Label>
              <Input ref={phone} id="phone" name="phone" />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild className="cursor-pointer">
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={() => {checkoutHandler()}} type="submit" className="cursor-pointer">Checkout</Button>
          </DialogFooter>

        </DialogContent>
      </Dialog>
    </>
  );
}

export default CheckOut;
