import { LocateIcon, MessageCircle, PhoneIcon } from "lucide-react";

function Footer() {
  return (
    <div className="py-12 border-t border-gray-400 my-10 px-[3vw] xl:px-[7vw]">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
         
          {/* first */}
          <div>

            <h2 className="text-xl font-bold mb-5">Shop Mart</h2>
            <small>Your one-stop destination for the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.</small>
            <div className="py-4  flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <LocateIcon size={20}/>
                <small>123 Shop Street, Octoper City, DC 12345</small>
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon size={20}/>
                <small>(+20) 01093333333</small>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle size={20}/>
                <small>support@shopmart.com</small>
              </div>
            </div>
          </div>

          {/* Second */}
          <div>
            <h2 className="font-bold mb-5">Shop</h2>
            <ul className="flex flex-col gap-2">
              <li className="cursor-pointer text-gray-600">Electronics</li>
              <li className="cursor-pointer text-gray-600">Fashion</li>
              <li className="cursor-pointer text-gray-600">Home & Garden</li>
              <li className="cursor-pointer text-gray-600">Sports</li>
              <li className="cursor-pointer text-gray-600">Deals</li>
            </ul>
          </div>

          {/* Third */}
          <div>
            <h2 className="font-bold mb-5">CUSTOMER SERVICE</h2>
            <ul className="flex flex-col gap-2">
              <li className="cursor-pointer text-gray-600">Contact Us</li>
              <li className="cursor-pointer text-gray-600">Help Center</li>
              <li className="cursor-pointer text-gray-600">Track Your Order</li>
              <li className="cursor-pointer text-gray-600">Returns & Exchanges</li>
              <li className="cursor-pointer text-gray-600">Size Guide</li>
            </ul>
          </div>

          {/* Fourth */}
          <div>
            <h2 className="font-bold mb-5">ABOUT</h2>
            <ul className="flex flex-col gap-2">
              <li className="cursor-pointer text-gray-600">About shopmart</li>
              <li className="cursor-pointer text-gray-600">Careers</li>
              <li className="cursor-pointer text-gray-600">Press</li>
              <li className="cursor-pointer text-gray-600">Investor Relations</li>
              <li className="cursor-pointer text-gray-600">Sustainability</li>
            </ul>
          </div>

          {/* Fifth */}
          <div>
            <h2 className="font-bold mb-5">POLICIES</h2>
            <ul className="flex flex-col gap-2">
              <li className="cursor-pointer text-gray-600">Privacy Policy</li>
              <li className="cursor-pointer text-gray-600">Terms of Service</li>
              <li className="cursor-pointer text-gray-600">Cookie Policy</li>
              <li className="cursor-pointer text-gray-600">Shipping Policy</li>
              <li className="cursor-pointer text-gray-600">Refund Policy</li>
            </ul>
          </div>


        </div>
      </div>
    </div>
  );
}

export default Footer;
