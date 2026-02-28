import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    id: bigint;
    status: Status;
    name: string;
    email: string;
    message: string;
    boxType: string;
    quantity: bigint;
    customerId?: Principal;
    phone: string;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    category: string;
    price: number;
}
export enum Status {
    pending = "pending",
    sold = "sold",
    completed = "completed"
}
export interface backendInterface {
    addProduct(name: string, description: string, price: number, category: string): Promise<Product>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getAllInquiriesByStatus(status: Status): Promise<Array<Inquiry>>;
    getAllProducts(): Promise<Array<Product>>;
    getProduct(id: bigint): Promise<Product>;
    placeInquiry(name: string, phone: string, email: string, boxType: string, quantity: bigint, message: string): Promise<Inquiry>;
    updateInquiryStatus(inquiryId: bigint, newStatus: Status): Promise<Inquiry>;
}
