import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
  };

  type Inquiry = {
    id : Nat;
    customerId : ?Principal;
    name : Text;
    phone : Text;
    email : Text;
    boxType : Text;
    quantity : Nat;
    message : Text;
    status : Status;
  };

  type Status = {
    #pending;
    #sold;
    #completed;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      switch (Text.compare(inquiry1.name, inquiry2.name)) {
        case (#equal) { Nat.compare(inquiry1.id, inquiry2.id) };
	      case (order) { order };
      };
    };
  };

  var nextProductId = 0;
  var nextInquiryId = 0;

  let products = Map.empty<Nat, Product>();
  let inquiries = Map.empty<Nat, Inquiry>();

  // Product Management
  public shared ({ caller }) func addProduct(name : Text, description : Text, price : Float, category : Text) : async Product {
    let product : Product = {
      id = nextProductId;
      name;
      description;
      price;
      category;
    };
    products.add(nextProductId, product);
    nextProductId += 1;
    product;
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  // Inquiry Management
  public shared ({ caller }) func placeInquiry(name : Text, phone : Text, email : Text, boxType : Text, quantity : Nat, message : Text) : async Inquiry {
    let inquiry : Inquiry = {
      id = nextInquiryId;
      customerId = ?caller;
      name;
      phone;
      email;
      boxType;
      quantity;
      message;
      status = #pending;
    };
    inquiries.add(nextInquiryId, inquiry);
    nextInquiryId += 1;
    inquiry;
  };

  public shared ({ caller }) func updateInquiryStatus(inquiryId : Nat, newStatus : Status) : async Inquiry {
    switch (inquiries.get(inquiryId)) {
      case (null) { Runtime.trap("Inquiry does not exist") };
      case (?inquiry) {
        let updatedInquiry : Inquiry = {
          id = inquiry.id;
          customerId = inquiry.customerId;
          name = inquiry.name;
          phone = inquiry.phone;
          email = inquiry.email;
          boxType = inquiry.boxType;
          quantity = inquiry.quantity;
          message = inquiry.message;
          status = newStatus;
        };
        inquiries.add(inquiryId, updatedInquiry);
        updatedInquiry;
      };
    };
  };

  public query ({ caller }) func getAllInquiriesByStatus(status : Status) : async [Inquiry] {
    inquiries.values().toArray().filter(
      func(inquiry) {
        inquiry.status == status;
      }
    );
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray().sort();
  };
};
