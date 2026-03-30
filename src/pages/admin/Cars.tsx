// // components/AdminProducts.jsx
// import { useEffect, useState, useCallback } from "react";
// import axios from "axios";
// import { useDropzone } from 'react-dropzone';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { toast } from "sonner";
// import { Trash2, Edit, Plus, X, Image as ImageIcon, Upload } from "lucide-react";

// const BASE_URL = "https://pricebackend-n0qq.onrender.com/api/products";

// // Category options
// const CATEGORY_OPTIONS = [
//   { value: "web-dashboards", label: "Web Dashboards", icon: "🌐" },
//   { value: "mobile-apps", label: "Mobile Apps", icon: "📱" },
//   { value: "desktop-software", label: "Desktop Software", icon: "💻" },
//   { value: "cloud-infrastructure", label: "Cloud Infrastructure", icon: "☁️" },
//   { value: "custom-development", label: "Custom Development", icon: "⚙️" },
//   { value: "competitive-pricing", label: "Competitive Pricing", icon: "💰" }
// ];

// export default function AdminProducts() {
//   const [products, setProducts] = useState([]);
//   const [open, setOpen] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [currentId, setCurrentId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [imageUrls, setImageUrls] = useState([]);
//   const [uploading, setUploading] = useState(false);

//   const [form, setForm] = useState({
//     title: "",
//     desc: "",
//     technologies: [],
//     images: [],
//     primaryimage: "",
//     fromprice: "",
//     toprice: "",
//     category: "",
//     weblink: "",
//   });

//   // Cloudinary configuration
//   const CLOUDINARY_CLOUD_NAME = 'dsewg9nlw';
//   const CLOUDINARY_UPLOAD_PRESET = 'blisssz';
//   const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

//   // Fetch all products
//   const fetchProducts = async () => {
//     try {
//       const res = await axios.get(`${BASE_URL}/all`);
//       if (res.data.success) {
//         setProducts(res.data.data || []);
//       }
//     } catch (err) {
//       toast.error("Failed to fetch products");
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // Open create dialog
//   const openCreate = () => {
//     setForm({
//       title: "",
//       desc: "",
//       technologies: [],
//       images: [],
//       primaryimage: "",
//       fromprice: "",
//       toprice: "",
//       category: "",
//       weblink: "",
//     });
//     setImageUrls([]);
//     setIsEdit(false);
//     setCurrentId(null);
//     setOpen(true);
//   };

//   // Open edit dialog
//   const openEdit = (product) => {
//     setForm({
//       title: product.title,
//       desc: product.desc,
//       technologies: product.technologies,
//       images: product.images,
//       primaryimage: product.primaryimage,
//       fromprice: product.fromprice,
//       toprice: product.toprice,
//       category: product.category,
//       weblink: product.weblink,
//     });
//     setImageUrls(product.images);
//     setCurrentId(product._id);
//     setIsEdit(true);
//     setOpen(true);
//   };

//   // Handle delete product
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this product?")) {
//       try {
//         await axios.delete(`${BASE_URL}/${id}`);
//         toast.success("Product deleted successfully");
//         fetchProducts();
//       } catch (err) {
//         toast.error("Failed to delete product");
//         console.error(err);
//       }
//     }
//   };

//   // Upload image to Cloudinary
//   const uploadImageToCloudinary = async (file) => {
//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

//     try {
//       const response = await fetch(CLOUDINARY_URL, {
//         method: "POST",
//         body: formData,
//       });
//       const data = await response.json();
//       return data.secure_url;
//     } catch (error) {
//       console.error("Upload error:", error);
//       throw error;
//     }
//   };

//   // Drag & drop functionality
//   const onDrop = useCallback(async (acceptedFiles) => {
//     if (acceptedFiles.length === 0) return;

//     setUploading(true);
//     const uploadedUrls = [];

//     for (const file of acceptedFiles) {
//       try {
//         const url = await uploadImageToCloudinary(file);
//         uploadedUrls.push(url);
//       } catch (error) {
//         toast.error(`Failed to upload ${file.name}`);
//       }
//     }

//     const newImages = [...imageUrls, ...uploadedUrls];
//     setImageUrls(newImages);
//     setForm({
//       ...form,
//       images: newImages,
//       primaryimage: form.primaryimage || (newImages[0] || "")
//     });
//     setUploading(false);
//     toast.success(`${uploadedUrls.length} image(s) uploaded successfully`);
//   }, [imageUrls, form]);

//   const { getRootProps, getInputProps, isDragActive } = useDropzone({
//     onDrop,
//     accept: {
//       'image/*': ['.jpeg', '.jpg', '.png', '.webp']
//     },
//     maxSize: 5242880, // 5MB
//     multiple: true
//   });

//   // Handle image upload (click method)
//   const handleImageUpload = async (e) => {
//     const files = Array.from(e.target.files);
//     if (files.length === 0) return;

//     setUploading(true);
//     const uploadedUrls = [];

//     for (const file of files) {
//       try {
//         const url = await uploadImageToCloudinary(file);
//         uploadedUrls.push(url);
//       } catch (error) {
//         toast.error(`Failed to upload ${file.name}`);
//       }
//     }

//     const newImages = [...imageUrls, ...uploadedUrls];
//     setImageUrls(newImages);
//     setForm({
//       ...form,
//       images: newImages,
//       primaryimage: form.primaryimage || (newImages[0] || "")
//     });
//     setUploading(false);
//     toast.success(`${uploadedUrls.length} image(s) uploaded successfully`);
//   };

//   // Remove image
//   const removeImage = (index) => {
//     const newImages = imageUrls.filter((_, i) => i !== index);
//     setImageUrls(newImages);
//     setForm({
//       ...form,
//       images: newImages,
//       primaryimage: form.primaryimage === imageUrls[index] ? (newImages[0] || "") : form.primaryimage
//     });
//   };

//   // Get category label and icon
//   const getCategoryDisplay = (categoryValue) => {
//     const category = CATEGORY_OPTIONS.find(c => c.value === categoryValue);
//     return category ? `${category.icon} ${category.label}` : categoryValue;
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {

//       // Validate required fields
//       if (!form.title || !form.desc || !form.category || !form.fromprice || !form.toprice) {
//         toast.error("Please fill all required fields");
//         setLoading(false);
//         return;
//       }

//       if (form.images.length === 0) {
//         toast.error("Please upload at least one image");
//         setLoading(false);
//         return;
//       }

//       const productData = {
//         ...form,
//         technologies: Array.isArray(form.technologies) ? form.technologies : form.technologies.split(",").map(t => t.trim()),
//         fromprice: form.fromprice.toString(),
//         toprice: form.toprice.toString(),
//       };

//       if (isEdit && currentId) {
//         await axios.put(`${BASE_URL}/${currentId}`, productData);
//         toast.success("Product updated successfully");
//       } else {
//         await axios.post(BASE_URL, productData);
//         toast.success("Product created successfully");
//       }

//       setOpen(false);
//       fetchProducts();
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Failed to save product");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-4 space-y-6">
//       <div className="flex justify-between items-center">
//         <div>
//           <h1 className="text-3xl font-bold">Product Management</h1>
//           <p className="text-muted-foreground">Manage your products and images</p>
//         </div>
//         <Button onClick={openCreate}>
//           <Plus className="mr-2 h-4 w-4" /> Add Product
//         </Button>
//       </div>

//       <Card>
//         <CardHeader>
//           <CardTitle>All Products</CardTitle>
//         </CardHeader>
//         <CardContent>
//           {products.length === 0 ? (
//             <p className="text-muted-foreground text-center py-8">No products found</p>
//           ) : (
//             <Table>
//               <TableHeader>
//                 <TableRow>
//                   <TableHead className="w-[80px]">Image</TableHead>
//                   <TableHead>Title</TableHead>
//                   <TableHead>Category</TableHead>
//                   <TableHead>Price Range</TableHead>
//                   <TableHead>Technologies</TableHead>
//                   <TableHead className="text-right">Actions</TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {products.map((product) => (
//                   <TableRow key={product._id}>
//                     <TableCell>
//                       {product.primaryimage && (
//                         <img
//                           src={product.primaryimage}
//                           alt={product.title}
//                           className="h-10 w-10 object-cover rounded"
//                         />
//                       )}
//                     </TableCell>
//                     <TableCell className="font-medium">{product.title}</TableCell>
//                     <TableCell>
//                       <Badge variant="secondary" className="whitespace-nowrap">
//                         {getCategoryDisplay(product.category)}
//                       </Badge>
//                     </TableCell>
//                     <TableCell>
//                       ${product.fromprice} - ${product.toprice}
//                     </TableCell>
//                     <TableCell>
//                       <div className="flex flex-wrap gap-1">
//                         {product.technologies.slice(0, 2).map((tech) => (
//                           <Badge key={tech} variant="outline" className="text-xs">
//                             {tech}
//                           </Badge>
//                         ))}
//                         {product.technologies.length > 2 && (
//                           <Badge variant="outline" className="text-xs">
//                             +{product.technologies.length - 2}
//                           </Badge>
//                         )}
//                       </div>
//                     </TableCell>
//                     <TableCell className="text-right space-x-2">
//                       <Button
//                         size="sm"
//                         variant="outline"
//                         onClick={() => openEdit(product)}
//                       >
//                         <Edit className="h-4 w-4" />
//                       </Button>
//                       <Button
//                         size="sm"
//                         variant="destructive"
//                         onClick={() => handleDelete(product._id)}
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           )}
//         </CardContent>
//       </Card>

//       {/* Create/Edit Dialog */}
//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>{isEdit ? "Edit Product" : "Create New Product"}</DialogTitle>
//           </DialogHeader>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Basic Information */}
//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <Label htmlFor="title">Title *</Label>
//                 <Input
//                   id="title"
//                   value={form.title}
//                   onChange={(e) => setForm({ ...form, title: e.target.value })}
//                   placeholder="Product title"
//                   required
//                 />
//               </div>

//               <div>
//                 <Label htmlFor="category">Category *</Label>
//                 <Select
//                   value={form.category}
//                   onValueChange={(value) => setForm({ ...form, category: value })}
//                   required
//                 >
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select a category" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {CATEGORY_OPTIONS.map((category) => (
//                       <SelectItem key={category.value} value={category.value}>
//                         <div className="flex items-center gap-2">
//                           <span className="text-lg">{category.icon}</span>
//                           <span>{category.label}</span>
//                         </div>
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <Label htmlFor="fromprice">From Price ($) *</Label>
//                 <Input
//                   id="fromprice"
//                   type="number"
//                   value={form.fromprice}
//                   onChange={(e) => setForm({ ...form, fromprice: e.target.value })}
//                   placeholder="0"
//                   required
//                 />
//               </div>

//               <div>
//                 <Label htmlFor="toprice">To Price ($) *</Label>
//                 <Input
//                   id="toprice"
//                   type="number"
//                   value={form.toprice}
//                   onChange={(e) => setForm({ ...form, toprice: e.target.value })}
//                   placeholder="0"
//                   required
//                 />
//               </div>

//               <div className="col-span-2">
//                 <Label htmlFor="weblink">Weblink</Label>
//                 <Input
//                   id="weblink"
//                   value={form.weblink}
//                   onChange={(e) => setForm({ ...form, weblink: e.target.value })}
//                   placeholder="https://..."
//                 />
//               </div>
//             </div>

//             {/* Description */}
//             <div>
//               <Label htmlFor="desc">Description *</Label>
//               <Textarea
//                 id="desc"
//                 value={form.desc}
//                 onChange={(e) => setForm({ ...form, desc: e.target.value })}
//                 rows={4}
//                 placeholder="Product description..."
//                 required
//               />
//             </div>

//             {/* Technologies */}
//             <div>
//               <Label htmlFor="technologies">Technologies (comma-separated) *</Label>
//               <Input
//                 id="technologies"
//                 value={Array.isArray(form.technologies) ? form.technologies.join(", ") : form.technologies}
//                 onChange={(e) => setForm({
//                   ...form,
//                   technologies: e.target.value.split(",").map(t => t.trim()).filter(t => t)
//                 })}
//                 placeholder="React, Node.js, MongoDB"
//                 required
//               />
//               <p className="text-xs text-muted-foreground mt-1">
//                 Separate technologies with commas
//               </p>
//             </div>

//             {/* Image Upload with Drag & Drop */}
//             <div>
//               <Label>Product Images *</Label>

//               {/* Drag & Drop Area */}
//               <div
//                 {...getRootProps()}
//                 className={`mt-2 border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
//                   ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
//               >
//                 <input {...getInputProps()} />
//                 <Upload className="mx-auto h-12 w-12 text-gray-400" />
//                 <p className="mt-2 text-sm text-gray-600">
//                   {isDragActive
//                     ? "Drop the images here..."
//                     : "Drag & drop images here, or click to select"}
//                 </p>
//                 <p className="text-xs text-gray-500 mt-1">
//                   Supports: JPG, PNG, WEBP (Max 5MB each)
//                 </p>
//               </div>

//               {/* Alternative upload button */}
//               <div className="mt-2">
//                 <input
//                   type="file"
//                   accept="image/*"
//                   multiple
//                   onChange={handleImageUpload}
//                   className="hidden"
//                   id="image-upload"
//                   disabled={uploading}
//                 />
//                 <label htmlFor="image-upload">
//                   <Button type="button" variant="outline" as="span" className="cursor-pointer" disabled={uploading}>
//                     <ImageIcon className="mr-2 h-4 w-4" />
//                     {uploading ? "Uploading..." : "Or Click to Select Images"}
//                   </Button>
//                 </label>
//               </div>

//               {/* Primary Image Selection */}
//               {imageUrls.length > 0 && (
//                 <div className="mt-4">
//                   <Label>Primary Image</Label>
//                   <Select
//                     value={form.primaryimage}
//                     onValueChange={(value) => setForm({ ...form, primaryimage: value })}
//                   >
//                     <SelectTrigger className="mt-1">
//                       <SelectValue placeholder="Select primary image" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {imageUrls.map((url, idx) => (
//                         <SelectItem key={idx} value={url}>
//                           <div className="flex items-center gap-2">
//                             <img src={url} alt="" className="h-8 w-8 object-cover rounded" />
//                             <span>Image {idx + 1}</span>
//                           </div>
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               )}

//               {/* Image Gallery Display */}
//               {imageUrls.length > 0 && (
//                 <div className="mt-4 grid grid-cols-4 gap-4">
//                   {imageUrls.map((url, idx) => (
//                     <div key={idx} className="relative group">
//                       <img
//                         src={url}
//                         alt={`Product ${idx + 1}`}
//                         className="h-24 w-24 object-cover rounded border-2"
//                         style={{
//                           borderColor: form.primaryimage === url ? '#3b82f6' : '#e5e7eb'
//                         }}
//                       />
//                       <button
//                         type="button"
//                         onClick={() => removeImage(idx)}
//                         className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                       >
//                         <X className="h-3 w-3" />
//                       </button>
//                       {form.primaryimage === url && (
//                         <Badge className="absolute bottom-0 left-0 text-xs bg-blue-500">
//                           Primary
//                         </Badge>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Form Actions */}
//             <div className="flex justify-end gap-2 pt-4 border-t">
//               <Button type="button" variant="outline" onClick={() => setOpen(false)}>
//                 Cancel
//               </Button>
//               <Button type="submit" disabled={loading}>
//                 {loading ? "Saving..." : (isEdit ? "Update Product" : "Create Product")}
//               </Button>
//             </div>
//           </form>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }












// components/AdminProducts.jsx
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useDropzone } from 'react-dropzone';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Trash2, Edit, Plus, X, Upload, Globe, ExternalLink } from "lucide-react";

const BASE_URL = "https://pricebackend-n0qq.onrender.com/api/products";

const CATEGORY_OPTIONS = [
  { value: "web-dashboards", label: "Web Dashboards", icon: "🌐" },
  { value: "mobile-apps", label: "Mobile Apps", icon: "📱" },
  { value: "desktop-software", label: "Desktop Software", icon: "💻" },
  { value: "cloud-infrastructure", label: "Cloud Infrastructure", icon: "☁️" },
  { value: "custom-development", label: "Custom Development", icon: "⚙️" },
  { value: "competitive-pricing", label: "Competitive Pricing", icon: "💰" }
];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageUrls, setImageUrls] = useState([]);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    desc: "",
    technologies: [],
    images: [],
    primaryimage: "",
    fromprice: "",
    toprice: "",
    category: "",
    weblink: "",
  });

  const CLOUDINARY_CLOUD_NAME = 'dsewg9nlw';
  const CLOUDINARY_UPLOAD_PRESET = 'blisssz';
  const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/all`);
      if (res.data.success) setProducts(res.data.data || []);
    } catch (err) {
      toast.error("Failed to fetch products");
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const openCreate = () => {
    setForm({ title: "", desc: "", technologies: [], images: [], primaryimage: "", fromprice: "", toprice: "", category: "", weblink: "" });
    setImageUrls([]);
    setIsEdit(false);
    setOpen(true);
  };

  const openEdit = (product) => {
    setForm({ ...product });
    setImageUrls(product.images || []);
    setCurrentId(product._id);
    setIsEdit(true);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`${BASE_URL}/${id}`);
      toast.success("Product deleted");
      fetchProducts();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    const response = await fetch(CLOUDINARY_URL, { method: "POST", body: formData });
    const data = await response.json();
    return data.secure_url;
  };

  const onDrop = useCallback(async (acceptedFiles) => {
    setUploading(true);
    const uploaded = [];
    for (const file of acceptedFiles) {
      try {
        const url = await uploadImageToCloudinary(file);
        uploaded.push(url);
      } catch (e) { toast.error(`Failed: ${file.name}`); }
    }
    const newImages = [...imageUrls, ...uploaded];
    setImageUrls(newImages);
    setForm(prev => ({ ...prev, images: newImages, primaryimage: prev.primaryimage || newImages[0] }));
    setUploading(false);
  }, [imageUrls]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { 'image/*': [] } });

  const removeImage = (index) => {
    const newImages = imageUrls.filter((_, i) => i !== index);
    setImageUrls(newImages);
    setForm(prev => ({
      ...prev,
      images: newImages,
      primaryimage: prev.primaryimage === imageUrls[index] ? (newImages[0] || "") : prev.primaryimage
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        technologies: Array.isArray(form.technologies) ? form.technologies : form.technologies.split(",").map(t => t.trim())
      };
      if (isEdit) await axios.put(`${BASE_URL}/${currentId}`, payload);
      else await axios.post(BASE_URL, payload);
      toast.success("Saved successfully");
      setOpen(false);
      fetchProducts();
    } catch (err) {
      toast.error("Error saving product");
    } finally { setLoading(false); }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Product Management</h1>
          <p className="text-muted-foreground text-sm">Manage your catalog items and media</p>
        </div>
        <Button onClick={openCreate} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" /> Add Product
        </Button>
      </div>

      {/* Desktop Table - Hidden on Mobile */}
      <div className="hidden md:block">
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Image</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price Range</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map(p => (
                  <TableRow key={p._id}>
                    <TableCell><img src={p.primaryimage} className="h-12 w-12 object-cover rounded-md border" alt="" /></TableCell>
                    <TableCell className="font-medium">{p.title}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{CATEGORY_OPTIONS.find(c => c.value === p.category)?.label || p.category}</Badge>
                    </TableCell>
                    <TableCell>{p.fromprice} XAF - {p.toprice} XAF</TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(p)}><Edit className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(p._id)}><Trash2 className="h-4 w-4" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Card Grid - Hidden on Desktop */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {products.map(p => (
          <Card key={p._id} className="overflow-hidden">
            <div className="flex p-4 gap-4">
              <img src={p.primaryimage} className="h-20 w-20 object-cover rounded-lg border" alt="" />
              <div className="flex-1 space-y-1">
                <h3 className="font-bold leading-none">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.fromprice} XAF - {p.toprice} XAF</p>
                <Badge className="text-[10px] h-5">{p.category}</Badge>
              </div>
            </div>
            <div className="bg-muted/50 p-2 flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => openEdit(p)}>
                <Edit className="h-4 w-4 mr-1" /> Edit
              </Button>
              <Button variant="destructive" size="sm" onClick={() => handleDelete(p._id)}>
                <Trash2 className="h-4 w-4 mr-1" /> Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Form Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl w-[95vw] max-h-[90vh] overflow-y-auto p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle>{isEdit ? "Edit" : "Create"} Product</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Title *</Label>
                <Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select value={form.category} onValueChange={v => setForm({ ...form, category: v })}>
                  <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                  <SelectContent>
                    {CATEGORY_OPTIONS.map(c => <SelectItem key={c.value} value={c.value}>{c.icon} {c.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>From Price ($) *</Label>
                <Input type="number" value={form.fromprice} onChange={e => setForm({ ...form, fromprice: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>To Price ($) *</Label>
                <Input type="number" value={form.toprice} onChange={e => setForm({ ...form, toprice: e.target.value })} required />
              </div>
              <div className="col-span-1 sm:col-span-2 space-y-2">
                <Label>Weblink</Label>
                <div className="relative">
                  <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input className="pl-9" value={form.weblink} onChange={e => setForm({ ...form, weblink: e.target.value })} placeholder="https://..." />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description *</Label>
              <Textarea rows={4} value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} required />
            </div>

            <div className="space-y-2">
              <Label>Technologies (comma-separated) *</Label>
              <Input
                value={Array.isArray(form.technologies) ? form.technologies.join(", ") : form.technologies}
                onChange={e => setForm({ ...form, technologies: e.target.value })}
                placeholder="React, Next.js, Tailwind"
                required
              />
            </div>

            <div className="space-y-4">
              <Label>Images</Label>
              <div {...getRootProps()} className={`border-2 border-dashed p-6 sm:p-10 text-center cursor-pointer rounded-xl transition-colors ${isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:bg-muted/50'}`}>
                <input {...getInputProps()} />
                <Upload className="mx-auto mb-2 text-muted-foreground h-8 w-8" />
                <p className="text-sm font-medium">{uploading ? "Uploading..." : "Click or drag images here"}</p>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG or WebP (max 5MB)</p>
              </div>

              {imageUrls.length > 0 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-wider text-muted-foreground">Set Primary Display Image</Label>
                    <Select value={form.primaryimage} onValueChange={v => setForm({ ...form, primaryimage: v })}>
                      <SelectTrigger className="w-full sm:w-[250px]"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {imageUrls.map((url, i) => <SelectItem key={i} value={url}>Image {i + 1}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {imageUrls.map((url, i) => (
                      <div key={i} className="relative aspect-square group">
                        <img src={url} className={`h-full w-full object-cover rounded-lg border-2 ${form.primaryimage === url ? 'border-primary shadow-sm' : 'border-transparent'}`} alt="" />
                        <button
                          type="button"
                          onClick={() => removeImage(i)}
                          className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground rounded-full p-1 shadow-lg sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="order-2 sm:order-1">Cancel</Button>
              <Button type="submit" disabled={loading} className="order-1 sm:order-2">
                {loading ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}