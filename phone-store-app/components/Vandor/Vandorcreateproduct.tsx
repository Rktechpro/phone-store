"use client";

import { useState, useRef } from "react";
import {
  Button,
  Card,
  Col,
  Modal,
  Row,
  message,
  Tag,
  Rate,
  Empty,
  Spin,
  Popconfirm,
  Tooltip,
} from "antd";

import {
  PlusOutlined,
  ShoppingOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

import Image from "next/image";
import { ProductFormData } from "../types/product.types";
import ProductForm from "../shared/Addproductmodel";
import { httpRequest } from "@/lib/httpRequest";
import { catchError } from "@/lib/catch.error";
import useSWR from "swr";
import { Fetcher } from "@/lib/fetch.url";
import { createProductPayload } from "@/utils/productPayload";

const Vandorcreateproduct = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editProduct, setEditProduct] = useState<any>(null);

  const { data, isLoading, mutate } = useSWR("/product", Fetcher);

  const products = data?.data || [];

  const handleCreateProduct = async (data: ProductFormData) => {
    try {
      setLoading(true);

      if (!data.productImage) {
        message.error("Please select product image");
        return;
      }

      const payload = createProductPayload(data);
      const response = await httpRequest.post(
        "/product/create-product",
        payload,
      );

      message.success(response.data.message || "Product created successfully");

      setOpen(false);
      await mutate();
    } catch (err: any) {
      catchError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product: any) => {
    setEditProduct(product);
    setOpen(true);
  };

  const handleUpdateProduct = async (data: ProductFormData) => {
    try {
      setLoading(true);

      const payload = createProductPayload(data);

      const response = await httpRequest.put(
        `/product/update-product/${editProduct._id}`,
        payload,
      );

      message.success(response.data.message || "Product updated successfully");
      setOpen(false);
      setEditProduct(null);

      await mutate();
    } catch (err: any) {
      catchError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      setLoading(true);

      const response = await httpRequest.delete(
        `/product/delete-product/${id}`,
      );

      message.success(response.data.message || "Product deleted successfully");

      await mutate();
    } catch (err: any) {
      catchError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setOpen(false);
      setEditProduct(null);
    }
  };

  const changeImage = async (productId: string) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";

    input.onchange = async () => {
      const image = input.files?.[0];

      if (!image) {
        message.error("File not selected");
        return;
      }

      try {
        setLoading(true);
        const formData = new FormData();
        formData.append("productImage", image);

        const response = await httpRequest.patch(
          `/product/image-update/${productId}`,
          formData,
        );

        message.success(response.data.message || "Image updated successfully");

        await mutate();
      } catch (error: any) {
        catchError(error);
      } finally {
        setLoading(false);
        input.remove();
      }
    };

    input.click();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-gray-500">Manage your store products here.</p>
        </div>

        <Button
          type="primary"
          danger
          size="large"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditProduct(null);
            setOpen(true);
          }}
        >
          Add Product
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Spin size="large" />
        </div>
      ) : products.length === 0 ? (
        <Empty description="No products found" />
      ) : (
        <Row gutter={[16, 16]}>
          {products.map((product: any) => (
            <Col key={product.productId} xs={12} sm={12} md={8} lg={6} xl={6}>
              <Card
                hoverable
                className="h-full"
                cover={
                  <div className="relative h-48 bg-gray-50 group">
                    <Popconfirm
                      title="Do you want to change image ?"
                      onConfirm={() => changeImage(product._id)}
                    >
                      <Image
                        src={`${process.env.NEXT_PUBLIC_URL_SERVER}${product.productImage}`}
                        alt={product.productName}
                        fill
                        className="object-contain p-3"
                        loading="eager"
                        unoptimized
                      />
                    </Popconfirm>

                    {/* Edit and Delete Icons */}
                    <div className="absolute top-2 right-2 z-10 flex gap-2">
                      <Tooltip title="Edit Product">
                        <Button
                          type="primary"
                          shape="circle"
                          icon={<EditOutlined />}
                          onClick={() => handleEdit(product)}
                        />
                      </Tooltip>

                      <Popconfirm
                        title="Delete Product"
                        description="Are you sure you want to delete this product?"
                        okText="Yes, Delete"
                        cancelText="Cancel"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => handleDeleteProduct(product.productId)}
                      >
                        <Tooltip title="Delete Product">
                          <Button
                            danger
                            type="primary"
                            shape="circle"
                            icon={<DeleteOutlined />}
                          />
                        </Tooltip>
                      </Popconfirm>
                    </div>
                  </div>
                }
              >
                <Tag color="blue">{product.productCategory}</Tag>

                <h3 className="font-semibold text-base mt-2 truncate">
                  {product.productName}
                </h3>

                <p className="text-gray-500">{product.productBrand}</p>

                <Rate
                  disabled
                  allowHalf
                  value={Number(product.productRating) || 0}
                />

                <div className="text-xl font-bold text-red-600 mt-3">
                  ₹{Number(product.productPrice).toLocaleString("en-IN")}
                </div>

                <p className="text-gray-500 text-sm mt-2">
                  Stock: {product.productStock}
                </p>

                <Button
                  block
                  type="primary"
                  danger
                  icon={<ShoppingOutlined />}
                  disabled={product.productStock <= 0}
                >
                  Add to cart
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* Add / Edit Product Modal */}
      <Modal
        title={editProduct ? "Edit Product" : "Add New Product"}
        open={open}
        onCancel={handleClose}
        footer={null}
        width={850}
        centered
        destroyOnHidden
        closable={!loading}
        mask={{ closable: !loading }}
      >
        <div className="py-4">
          <ProductForm
            key={editProduct?.productId || "new-product"}
            initialValues={editProduct || undefined}
            onSubmit={editProduct ? handleUpdateProduct : handleCreateProduct}
            loading={loading}
          />
        </div>
      </Modal>
    </div>
  );
};

export default Vandorcreateproduct;
