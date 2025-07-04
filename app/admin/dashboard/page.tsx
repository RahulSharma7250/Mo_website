"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  BarChart,
  LineChart,
  Search,
  Plus,
  Edit,
  Trash2,
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Bell,
  Settings,
  LogOut,
  ChevronDown,
  Calendar,
  Filter,
  Menu,
  X,
  Eye,
  Download,
  Upload,
  Star,
  TrendingUp,
  TrendingDown,
  Activity,
  CreditCard,
  Truck,
  AlertCircle,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Save,
  RefreshCw,
} from "lucide-react"

// --- Types ---
type Order = {
  id: string
  customer: string
  email: string
  date: string
  status: string
  total: number
  items: number
  payment: string
}

type Product = {
  id: number
  name: string
  price: number
  stock: number
  category: string
  image: string
  status: string
  sales: number
  rating: number
  sku: string
}

type Customer = {
  id: number
  name: string
  email: string
  phone: string
  role: string
  orders: number
  totalSpent: number
  joined: string
  status: string
  location: string
}

// --- Data ---
const dashboardStats = {
  revenue: { value: 12543.0, change: 12.5, trend: "up" },
  orders: { value: 243, change: 8.2, trend: "up" },
  customers: { value: 1294, change: 5.4, trend: "up" },
  conversion: { value: 3.2, change: -0.3, trend: "down" },
}

const recentOrders: Order[] = [
  {
    id: "ORD-001",
    customer: "John Doe",
    email: "john@example.com",
    date: "2023-04-05",
    status: "Delivered",
    total: 129.99,
    items: 2,
    payment: "Credit Card",
  },
  {
    id: "ORD-002",
    customer: "Jane Smith",
    email: "jane@example.com",
    date: "2023-04-04",
    status: "Processing",
    total: 299.99,
    items: 1,
    payment: "PayPal",
  },
  {
    id: "ORD-003",
    customer: "Robert Johnson",
    email: "robert@example.com",
    date: "2023-04-03",
    status: "Shipped",
    total: 79.99,
    items: 3,
    payment: "Credit Card",
  },
  {
    id: "ORD-004",
    customer: "Emily Davis",
    email: "emily@example.com",
    date: "2023-04-02",
    status: "Delivered",
    total: 149.99,
    items: 1,
    payment: "Apple Pay",
  },
  {
    id: "ORD-005",
    customer: "Michael Brown",
    email: "michael@example.com",
    date: "2023-04-01",
    status: "Processing",
    total: 89.99,
    items: 2,
    payment: "Credit Card",
  },
]

const products: Product[] = [
  {
    id: 1,
    name: "Wireless Earbuds Pro",
    price: 129.99,
    stock: 45,
    category: "Audio",
    image: "/placeholder.svg?height=50&width=50",
    status: "Active",
    sales: 120,
    rating: 4.8,
    sku: "WEP-001",
  },
  {
    id: 2,
    name: "Smart Watch Ultra",
    price: 299.99,
    stock: 28,
    category: "Wearables",
    image: "/placeholder.svg?height=50&width=50",
    status: "Active",
    sales: 84,
    rating: 4.9,
    sku: "SWU-002",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 79.99,
    stock: 36,
    category: "Audio",
    image: "/placeholder.svg?height=50&width=50",
    status: "Active",
    sales: 56,
    rating: 4.7,
    sku: "BTS-003",
  },
  {
    id: 4,
    name: "Phone Stand Pro",
    price: 24.99,
    stock: 52,
    category: "Accessories",
    image: "/placeholder.svg?height=50&width=50",
    status: "Active",
    sales: 42,
    rating: 4.5,
    sku: "PSP-004",
  },
  {
    id: 5,
    name: "Tablet Pro 12.9",
    price: 499.99,
    stock: 17,
    category: "Electronics",
    image: "/placeholder.svg?height=50&width=50",
    status: "Low Stock",
    sales: 76,
    rating: 4.9,
    sku: "TPR-005",
  },
  {
    id: 6,
    name: "Wireless Charger Pad",
    price: 39.99,
    stock: 63,
    category: "Accessories",
    image: "/placeholder.svg?height=50&width=50",
    status: "Active",
    sales: 38,
    rating: 4.6,
    sku: "WCP-006",
  },
]

const customers: Customer[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    role: "Customer",
    orders: 5,
    totalSpent: 649.95,
    joined: "2023-01-15",
    status: "Active",
    location: "New York, NY",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1 (555) 234-5678",
    role: "VIP Customer",
    orders: 8,
    totalSpent: 1299.92,
    joined: "2023-02-20",
    status: "Active",
    location: "Los Angeles, CA",
  },
  {
    id: 3,
    name: "Robert Johnson",
    email: "robert@example.com",
    phone: "+1 (555) 345-6789",
    role: "Customer",
    orders: 3,
    totalSpent: 239.97,
    joined: "2023-03-10",
    status: "Active",
    location: "Chicago, IL",
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    phone: "+1 (555) 456-7890",
    role: "Admin",
    orders: 0,
    totalSpent: 0,
    joined: "2022-11-05",
    status: "Active",
    location: "Seattle, WA",
  },
  {
    id: 5,
    name: "Michael Brown",
    email: "michael@example.com",
    phone: "+1 (555) 567-8901",
    role: "VIP Customer",
    orders: 12,
    totalSpent: 2149.88,
    joined: "2022-09-18",
    status: "Active",
    location: "Miami, FL",
  },
]

const analytics = {
  salesData: [
    { month: "Jan", sales: 4000, orders: 240 },
    { month: "Feb", sales: 3000, orders: 180 },
    { month: "Mar", sales: 5000, orders: 300 },
    { month: "Apr", sales: 4500, orders: 270 },
    { month: "May", sales: 6000, orders: 360 },
    { month: "Jun", sales: 5500, orders: 330 },
  ],
  topProducts: [
    { name: "Smart Watch Ultra", sales: 84, revenue: 25199.16 },
    { name: "Wireless Earbuds Pro", sales: 120, revenue: 15598.8 },
    { name: "Tablet Pro 12.9", sales: 76, revenue: 37999.24 },
  ],
  categoryBreakdown: [
    { category: "Electronics", percentage: 45, revenue: 45000 },
    { category: "Audio", percentage: 30, revenue: 30000 },
    { category: "Wearables", percentage: 20, revenue: 20000 },
    { category: "Accessories", percentage: 5, revenue: 5000 },
  ],
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchQuery, setSearchQuery] = useState("")
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showProductModal, setShowProductModal] = useState(false)
  const [showOrderModal, setShowOrderModal] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Check authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      if (typeof window !== "undefined") {
        const adminAuth = localStorage.getItem("adminAuth") || document.cookie.includes("adminAuth=true")

        if (adminAuth === "true" || adminAuth) {
          setIsAuthenticated(true)
        } else {
          router.push("/admin/login")
          return
        }
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [router])

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("adminAuth")
      localStorage.removeItem("adminRemember")
      document.cookie = "adminAuth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    }
    router.push("/admin/login")
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return "bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400"
      case "shipped":
        return "bg-blue-100 text-blue-800 dark:bg-blue-800/20 dark:text-blue-400"
      case "processing":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-800/20 dark:text-yellow-400"
      case "cancelled":
        return "bg-red-100 text-red-800 dark:bg-red-800/20 dark:text-red-400"
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-800/20 dark:text-green-400"
      case "low stock":
        return "bg-orange-100 text-orange-800 dark:bg-orange-800/20 dark:text-orange-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800/20 dark:text-gray-400"
    }
  }

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-mono-50 dark:bg-mono-950 flex items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-black dark:border-white border-t-transparent mx-auto mb-4" />
          <p className="text-mono-500 dark:text-mono-400">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  // Don't render dashboard if not authenticated
  if (!isAuthenticated) {
    return null
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-mono-50 dark:bg-mono-950">
      {/* Admin Header */}
      <header className="bg-white dark:bg-black border-b border-mono-200 dark:border-mono-800 sticky top-0 z-30">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                className="md:hidden rounded-none border-mono-200 dark:border-mono-800"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
              <div>
                <h1 className="text-xl font-bold">MONO Admin</h1>
                <p className="text-xs text-mono-500 dark:text-mono-400">Dashboard v2.0</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-mono-500 dark:text-mono-400" />
                <Input
                  placeholder="Search anything..."
                  className="pl-10 w-64 rounded-none border-mono-200 dark:border-mono-800"
                />
              </div>

              <Button variant="ghost" size="icon" className="rounded-full relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                  3
                </span>
              </Button>

              <div className="flex items-center gap-3 border-l border-mono-200 dark:border-mono-800 pl-3 ml-2">
                <div className="relative h-8 w-8 rounded-full overflow-hidden">
                  <Image src="/placeholder.svg?height=32&width=32" alt="Admin" fill className="object-cover" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">Admin User</p>
                  <p className="text-xs text-mono-500 dark:text-mono-400">admin@mono.com</p>
                </div>
                <ChevronDown className="h-4 w-4 text-mono-500 dark:text-mono-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Enhanced Sidebar */}
          <AnimatePresence>
            {(showMobileMenu || !window.matchMedia("(max-width: 768px)").matches) && (
              <motion.aside
                className="w-full md:w-64 md:sticky md:top-24 space-y-8 bg-white dark:bg-black p-6 border border-mono-200 dark:border-mono-800 md:h-[calc(100vh-8rem)]"
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: "auto" }}
                exit={{ opacity: 0, x: -20, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-1">
                  <h2 className="text-xs uppercase tracking-wider text-mono-500 dark:text-mono-400 font-medium mb-2">
                    Main Menu
                  </h2>
                  <Tabs
                    defaultValue="dashboard"
                    value={activeTab}
                    onValueChange={(value) => {
                      setActiveTab(value)
                      setShowMobileMenu(false)
                    }}
                    orientation="vertical"
                    className="w-full"
                  >
                    <TabsList className="flex flex-col h-auto bg-transparent space-y-1 p-0">
                      <TabsTrigger
                        value="dashboard"
                        className="justify-start px-3 py-2 h-9 data-[state=active]:bg-mono-100 data-[state=active]:dark:bg-mono-900 rounded-none w-full"
                      >
                        <BarChart className="h-4 w-4 mr-2" />
                        Dashboard
                      </TabsTrigger>
                      <TabsTrigger
                        value="products"
                        className="justify-start px-3 py-2 h-9 data-[state=active]:bg-mono-100 data-[state=active]:dark:bg-mono-900 rounded-none w-full"
                      >
                        <Package className="h-4 w-4 mr-2" />
                        Products
                      </TabsTrigger>
                      <TabsTrigger
                        value="orders"
                        className="justify-start px-3 py-2 h-9 data-[state=active]:bg-mono-100 data-[state=active]:dark:bg-mono-900 rounded-none w-full"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Orders
                      </TabsTrigger>
                      <TabsTrigger
                        value="customers"
                        className="justify-start px-3 py-2 h-9 data-[state=active]:bg-mono-100 data-[state=active]:dark:bg-mono-900 rounded-none w-full"
                      >
                        <Users className="h-4 w-4 mr-2" />
                        Customers
                      </TabsTrigger>
                      <TabsTrigger
                        value="analytics"
                        className="justify-start px-3 py-2 h-9 data-[state=active]:bg-mono-100 data-[state=active]:dark:bg-mono-900 rounded-none w-full"
                      >
                        <Activity className="h-4 w-4 mr-2" />
                        Analytics
                      </TabsTrigger>
                      <TabsTrigger
                        value="inventory"
                        className="justify-start px-3 py-2 h-9 data-[state=active]:bg-mono-100 data-[state=active]:dark:bg-mono-900 rounded-none w-full"
                      >
                        <Package className="h-4 w-4 mr-2" />
                        Inventory
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div className="space-y-1">
                  <h2 className="text-xs uppercase tracking-wider text-mono-500 dark:text-mono-400 font-medium mb-2">
                    Settings
                  </h2>
                  <div className="space-y-1">
                    <Button variant="ghost" className="w-full justify-start rounded-none">
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </Button>
                    <Button variant="ghost" className="w-full justify-start rounded-none" onClick={handleLogout}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-mono-200 dark:border-mono-800">
                  <div className="bg-mono-100 dark:bg-mono-900 p-4">
                    <p className="text-sm font-medium mb-1">System Status</p>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      <p className="text-xs text-mono-500 dark:text-mono-400">All systems operational</p>
                    </div>
                    <Button size="sm" variant="outline" className="w-full rounded-none border-black dark:border-white">
                      View Status
                    </Button>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <main className="flex-1">
            <Tabs value={activeTab} className="space-y-6">
              {/* Dashboard Tab */}
              <TabsContent value="dashboard" className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold">Dashboard Overview</h1>
                      <p className="text-mono-500 dark:text-mono-400">
                        Welcome back, here's what's happening with your store
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Calendar className="h-4 w-4 mr-2" />
                        Last 30 days
                        <ChevronDown className="h-4 w-4 ml-2" />
                      </Button>
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                      <Button size="sm" className="rounded-none">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Refresh
                      </Button>
                    </div>
                  </div>

                  {/* Enhanced Stats Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                          <DollarSign className="h-4 w-4 text-mono-500 dark:text-mono-400" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">${dashboardStats.revenue.value.toLocaleString()}</div>
                          <p className="text-xs text-mono-500 dark:text-mono-400 flex items-center mt-1">
                            {dashboardStats.revenue.trend === "up" ? (
                              <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                            )}
                            {dashboardStats.revenue.change > 0 ? "+" : ""}
                            {dashboardStats.revenue.change}% from last month
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 }}
                    >
                      <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                          <ShoppingCart className="h-4 w-4 text-mono-500 dark:text-mono-400" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{dashboardStats.orders.value.toLocaleString()}</div>
                          <p className="text-xs text-mono-500 dark:text-mono-400 flex items-center mt-1">
                            {dashboardStats.orders.trend === "up" ? (
                              <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                            )}
                            {dashboardStats.orders.change > 0 ? "+" : ""}
                            {dashboardStats.orders.change}% from last month
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.3 }}
                    >
                      <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
                          <Users className="h-4 w-4 text-mono-500 dark:text-mono-400" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{dashboardStats.customers.value.toLocaleString()}</div>
                          <p className="text-xs text-mono-500 dark:text-mono-400 flex items-center mt-1">
                            {dashboardStats.customers.trend === "up" ? (
                              <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                            )}
                            {dashboardStats.customers.change > 0 ? "+" : ""}
                            {dashboardStats.customers.change}% from last month
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 }}
                    >
                      <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                          <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                          <TrendingUp className="h-4 w-4 text-mono-500 dark:text-mono-400" />
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold">{dashboardStats.conversion.value}%</div>
                          <p className="text-xs text-mono-500 dark:text-mono-400 flex items-center mt-1">
                            {dashboardStats.conversion.trend === "up" ? (
                              <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3 mr-1 text-red-500" />
                            )}
                            {dashboardStats.conversion.change > 0 ? "+" : ""}
                            {dashboardStats.conversion.change}% from last month
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>

                  {/* Charts Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.5 }}
                    >
                      <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                        <CardHeader className="flex items-center justify-between">
                          <CardTitle>Sales Overview</CardTitle>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-none border-mono-300 dark:border-mono-700"
                          >
                            Monthly
                            <ChevronDown className="h-4 w-4 ml-2" />
                          </Button>
                        </CardHeader>
                        <CardContent>
                          <div className="h-[300px] flex items-center justify-center bg-mono-100 dark:bg-mono-900">
                            <div className="text-center">
                              <BarChart className="h-8 w-8 text-mono-500 dark:text-mono-400 mx-auto mb-2" />
                              <span className="text-mono-500 dark:text-mono-400">Sales Chart</span>
                              <p className="text-xs text-mono-400 dark:text-mono-500 mt-1">
                                Interactive chart coming soon
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 }}
                    >
                      <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                        <CardHeader className="flex items-center justify-between">
                          <CardTitle>Top Products</CardTitle>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-none border-mono-300 dark:border-mono-700"
                          >
                            View All
                          </Button>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {analytics.topProducts.map((product, index) => (
                              <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <div className="h-8 w-8 bg-mono-100 dark:bg-mono-900 rounded flex items-center justify-center">
                                    <span className="text-xs font-medium">{index + 1}</span>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium">{product.name}</p>
                                    <p className="text-xs text-mono-500 dark:text-mono-400">{product.sales} sales</p>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm font-medium">${product.revenue.toLocaleString()}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>

                  {/* Recent Orders */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 }}
                  >
                    <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                      <CardHeader className="flex items-center justify-between">
                        <CardTitle>Recent Orders</CardTitle>
                        <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                          View All Orders
                        </Button>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-mono-200 dark:border-mono-800">
                                <th className="text-left font-medium p-3">Order</th>
                                <th className="text-left font-medium p-3">Customer</th>
                                <th className="text-left font-medium p-3">Status</th>
                                <th className="text-left font-medium p-3">Date</th>
                                <th className="text-right font-medium p-3">Total</th>
                                <th className="text-right font-medium p-3">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {recentOrders.slice(0, 5).map((order, index) => (
                                <motion.tr
                                  key={order.id}
                                  className="border-b border-mono-200 dark:border-mono-800"
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.3, delay: 0.1 * index }}
                                >
                                  <td className="p-3">
                                    <div>
                                      <p className="font-medium">{order.id}</p>
                                      <p className="text-xs text-mono-500 dark:text-mono-400">{order.items} items</p>
                                    </div>
                                  </td>
                                  <td className="p-3">
                                    <div>
                                      <p className="font-medium">{order.customer}</p>
                                      <p className="text-xs text-mono-500 dark:text-mono-400">{order.email}</p>
                                    </div>
                                  </td>
                                  <td className="p-3">
                                    <span className={`inline-block px-2 py-1 text-xs ${getStatusColor(order.status)}`}>
                                      {order.status}
                                    </span>
                                  </td>
                                  <td className="p-3">{order.date}</td>
                                  <td className="p-3 text-right font-medium">${order.total.toFixed(2)}</td>
                                  <td className="p-3 text-right">
                                    <div className="flex justify-end gap-1">
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="rounded-none h-8 w-8"
                                        onClick={() => {
                                          setSelectedOrder(order)
                                          setShowOrderModal(true)
                                        }}
                                      >
                                        <Eye className="h-4 w-4" />
                                      </Button>
                                      <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                        <Edit className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  </td>
                                </motion.tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </motion.div>
              </TabsContent>

              {/* Products Tab */}
              <TabsContent value="products" className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold">Product Management</h1>
                      <p className="text-mono-500 dark:text-mono-400">Manage your product inventory and details</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-mono-500 dark:text-mono-400" />
                        <Input
                          placeholder="Search products..."
                          className="pl-10 rounded-none border-mono-300 dark:border-mono-700"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                      <Button className="rounded-none gap-2" onClick={() => setShowProductModal(true)}>
                        <Plus className="h-4 w-4" />
                        Add Product
                      </Button>
                    </div>
                  </div>

                  <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-mono-200 dark:border-mono-800">
                              <th className="text-left font-medium p-4">Product</th>
                              <th className="text-left font-medium p-4">SKU</th>
                              <th className="text-left font-medium p-4">Category</th>
                              <th className="text-left font-medium p-4">Price</th>
                              <th className="text-left font-medium p-4">Stock</th>
                              <th className="text-left font-medium p-4">Sales</th>
                              <th className="text-left font-medium p-4">Status</th>
                              <th className="text-right font-medium p-4">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {products
                              .filter(
                                (product) =>
                                  product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  product.sku.toLowerCase().includes(searchQuery.toLowerCase()),
                              )
                              .map((product, index) => (
                                <motion.tr
                                  key={product.id}
                                  className="border-b border-mono-200 dark:border-mono-800"
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.3, delay: 0.05 * index }}
                                >
                                  <td className="p-4">
                                    <div className="flex items-center gap-3">
                                      <div className="relative h-12 w-12 overflow-hidden">
                                        <Image
                                          src={product.image || "/placeholder.svg"}
                                          alt={product.name}
                                          fill
                                          className="object-cover"
                                        />
                                      </div>
                                      <div>
                                        <p className="font-medium">{product.name}</p>
                                        <div className="flex items-center gap-1 mt-1">
                                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                          <span className="text-xs text-mono-500 dark:text-mono-400">
                                            {product.rating}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="p-4">
                                    <span className="text-sm font-mono">{product.sku}</span>
                                  </td>
                                  <td className="p-4">{product.category}</td>
                                  <td className="p-4 font-medium">${product.price.toFixed(2)}</td>
                                  <td className="p-4">
                                    <span className={`inline-block px-2 py-1 text-xs ${getStatusColor(product.status)}`}>
                                      {product.stock} units
                                    </span>
                                  </td>
                                  <td className="p-4">{product.sales}</td>
                                  <td className="p-4">
                                    <span className={`inline-block px-2 py-1 text-xs ${getStatusColor(product.status)}`}>
                                      {product.status}
                                    </span>
                                  </td>
                                  <td className="p-4 text-right">
                                    <div className="flex justify-end gap-1">
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="rounded-none h-8 w-8"
                                        onClick={() => {
                                          setSelectedProduct(product)
                                          setShowProductModal(true)
                                        }}
                                      >
                                        <Eye className="h-4 w-4" />
                                      </Button>
                                      <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                        <Edit className="h-4 w-4" />
                                      </Button>
                                      <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                      <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                        <MoreHorizontal className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  </td>
                                </motion.tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders" className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold">Order Management</h1>
                      <p className="text-mono-500 dark:text-mono-400">Track and manage customer orders</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-mono-500 dark:text-mono-400" />
                        <Input
                          placeholder="Search orders..."
                          className="pl-10 rounded-none border-mono-300 dark:border-mono-700"
                        />
                      </div>
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>

                  <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-mono-200 dark:border-mono-800">
                              <th className="text-left font-medium p-4">Order ID</th>
                              <th className="text-left font-medium p-4">Customer</th>
                              <th className="text-left font-medium p-4">Date</th>
                              <th className="text-left font-medium p-4">Status</th>
                              <th className="text-left font-medium p-4">Payment</th>
                              <th className="text-left font-medium p-4">Items</th>
                              <th className="text-right font-medium p-4">Total</th>
                              <th className="text-right font-medium p-4">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {recentOrders.map((order, index) => (
                              <motion.tr
                                key={order.id}
                                className="border-b border-mono-200 dark:border-mono-800"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: 0.05 * index }}
                              >
                                <td className="p-4">
                                  <span className="font-mono text-sm">{order.id}</span>
                                </td>
                                <td className="p-4">
                                  <div>
                                    <p className="font-medium">{order.customer}</p>
                                    <p className="text-xs text-mono-500 dark:text-mono-400">{order.email}</p>
                                  </div>
                                </td>
                                <td className="p-4">{order.date}</td>
                                <td className="p-4">
                                  <span className={`inline-block px-2 py-1 text-xs ${getStatusColor(order.status)}`}>
                                    {order.status}
                                  </span>
                                </td>
                                <td className="p-4">
                                  <div className="flex items-center gap-2">
                                    <CreditCard className="h-4 w-4 text-mono-500 dark:text-mono-400" />
                                    <span className="text-sm">{order.payment}</span>
                                  </div>
                                </td>
                                <td className="p-4">{order.items}</td>
                                <td className="p-4 text-right font-medium">${order.total.toFixed(2)}</td>
                                <td className="p-4 text-right">
                                  <div className="flex justify-end gap-1">
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="rounded-none h-8 w-8"
                                      onClick={() => {
                                        setSelectedOrder(order)
                                        setShowOrderModal(true)
                                      }}
                                    >
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                      <Truck className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </td>
                              </motion.tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* Customers Tab */}
              <TabsContent value="customers" className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold">Customer Management</h1>
                      <p className="text-mono-500 dark:text-mono-400">Manage your customer relationships</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-mono-500 dark:text-mono-400" />
                        <Input
                          placeholder="Search customers..."
                          className="pl-10 rounded-none border-mono-300 dark:border-mono-700"
                        />
                      </div>
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Filter className="h-4 w-4 mr-2" />
                        Filter
                      </Button>
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>

                  <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                    <CardContent className="p-0">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b border-mono-200 dark:border-mono-800">
                              <th className="text-left font-medium p-4">Customer</th>
                              <th className="text-left font-medium p-4">Contact</th>
                              <th className="text-left font-medium p-4">Location</th>
                              <th className="text-left font-medium p-4">Role</th>
                              <th className="text-left font-medium p-4">Orders</th>
                              <th className="text-left font-medium p-4">Total Spent</th>
                              <th className="text-left font-medium p-4">Joined</th>
                              <th className="text-right font-medium p-4">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {customers.map((customer, index) => (
                              <motion.tr
                                key={customer.id}
                                className="border-b border-mono-200 dark:border-mono-800"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: 0.05 * index }}
                              >
                                <td className="p-4">
                                  <div className="flex items-center gap-3">
                                    <div className="relative h-10 w-10 rounded-full overflow-hidden bg-mono-100 dark:bg-mono-900">
                                      <div className="h-full w-full flex items-center justify-center">
                                        <span className="text-sm font-medium">
                                          {customer.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")}
                                        </span>
                                      </div>
                                    </div>
                                    <div>
                                      <p className="font-medium">{customer.name}</p>
                                      <p className="text-xs text-mono-500 dark:text-mono-400">{customer.email}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-4">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <Mail className="h-3 w-3 text-mono-500 dark:text-mono-400" />
                                      <span className="text-xs">{customer.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Phone className="h-3 w-3 text-mono-500 dark:text-mono-400" />
                                      <span className="text-xs">{customer.phone}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-4">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-3 w-3 text-mono-500 dark:text-mono-400" />
                                    <span className="text-xs">{customer.location}</span>
                                  </div>
                                </td>
                                <td className="p-4">
                                  <span
                                    className={`inline-block px-2 py-1 text-xs ${
                                      customer.role === "Admin"
                                        ? "bg-purple-100 text-purple-800 dark:bg-purple-800/20 dark:text-purple-400"
                                        : customer.role === "VIP Customer"
                                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-800/20 dark:text-yellow-400"
                                          : "bg-blue-100 text-blue-800 dark:bg-blue-800/20 dark:text-blue-400"
                                    }`}
                                  >
                                    {customer.role}
                                  </span>
                                </td>
                                <td className="p-4">{customer.orders}</td>
                                <td className="p-4 font-medium">${customer.totalSpent.toFixed(2)}</td>
                                <td className="p-4">{customer.joined}</td>
                                <td className="p-4 text-right">
                                  <div className="flex justify-end gap-1">
                                    <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                      <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                      <Mail className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="rounded-none h-8 w-8">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </div>
                                </td>
                              </motion.tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* Analytics Tab */}
              <TabsContent value="analytics" className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold">Analytics & Reports</h1>
                      <p className="text-mono-500 dark:text-mono-400">Detailed insights into your business performance</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Calendar className="h-4 w-4 mr-2" />
                        Last 6 months
                        <ChevronDown className="h-4 w-4 ml-2" />
                      </Button>
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <Download className="h-4 w-4 mr-2" />
                        Export Report
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                      <CardHeader>
                        <CardTitle>Revenue Breakdown</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {analytics.categoryBreakdown.map((category, index) => (
                            <div key={index} className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm font-medium">{category.category}</span>
                                <span className="text-sm">${category.revenue.toLocaleString()}</span>
                              </div>
                              <div className="w-full bg-mono-200 dark:bg-mono-800 rounded-full h-2">
                                <div
                                  className="bg-black dark:bg-white h-2 rounded-full transition-all duration-500"
                                  style={{ width: `${category.percentage}%` }}
                                ></div>
                              </div>
                              <div className="text-xs text-mono-500 dark:text-mono-400">
                                {category.percentage}% of total revenue
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                      <CardHeader>
                        <CardTitle>Performance Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">Average Order Value</p>
                              <p className="text-2xl font-bold">$156.78</p>
                            </div>
                            <div className="text-green-500">
                              <TrendingUp className="h-5 w-5" />
                            </div>
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">Customer Lifetime Value</p>
                              <p className="text-2xl font-bold">$892.45</p>
                            </div>
                            <div className="text-green-500">
                              <TrendingUp className="h-5 w-5" />
                            </div>
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">Return Rate</p>
                              <p className="text-2xl font-bold">2.3%</p>
                            </div>
                            <div className="text-red-500">
                              <TrendingDown className="h-5 w-5" />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                    <CardHeader>
                      <CardTitle>Sales Trend</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[400px] flex items-center justify-center bg-mono-100 dark:bg-mono-900">
                        <div className="text-center">
                          <LineChart className="h-12 w-12 text-mono-500 dark:text-mono-400 mx-auto mb-4" />
                          <span className="text-mono-500 dark:text-mono-400">Advanced Analytics Chart</span>
                          <p className="text-xs text-mono-400 dark:text-mono-500 mt-2">
                            Interactive charts with real-time data coming soon
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              {/* Inventory Tab */}
              <TabsContent value="inventory" className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold">Inventory Management</h1>
                      <p className="text-mono-500 dark:text-mono-400">Track stock levels and manage inventory</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button variant="outline" size="sm" className="rounded-none border-mono-300 dark:border-mono-700">
                        <AlertCircle className="h-4 w-4 mr-2" />
                        Low Stock Alerts
                      </Button>
                      <Button className="rounded-none gap-2">
                        <Upload className="h-4 w-4" />
                        Bulk Update
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Package className="h-5 w-5" />
                          Total Products
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{products.length}</div>
                        <p className="text-xs text-mono-500 dark:text-mono-400">Active products</p>
                      </CardContent>
                    </Card>

                    <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <AlertCircle className="h-5 w-5" />
                          Low Stock Items
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-orange-500">
                          {products.filter((p) => p.stock < 20).length}
                        </div>
                        <p className="text-xs text-mono-500 dark:text-mono-400">Need attention</p>
                      </CardContent>
                    </Card>

                    <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" />
                          In Stock
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-500">
                          {products.filter((p) => p.stock >= 20).length}
                        </div>
                        <p className="text-xs text-mono-500 dark:text-mono-400">Well stocked</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-mono-200 dark:border-mono-800 rounded-none">
                    <CardHeader>
                      <CardTitle>Stock Levels</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {products.map((product, index) => (
                          <motion.div
                            key={product.id}
                            className="flex items-center justify-between p-3 border border-mono-200 dark:border-mono-800"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.05 * index }}
                          >
                            <div className="flex items-center gap-3">
                              <div className="relative h-10 w-10 overflow-hidden">
                                <Image
                                  src={product.image || "/placeholder.svg"}
                                  alt={product.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-medium">{product.name}</p>
                                <p className="text-xs text-mono-500 dark:text-mono-400">{product.sku}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <p className="font-medium">{product.stock} units</p>
                                <p className="text-xs text-mono-500 dark:text-mono-400">
                                  {product.stock < 20 ? "Low stock" : "In stock"}
                                </p>
                              </div>
                              <div className="w-24">
                                <div className="w-full bg-mono 200 dark:bg-mono-800 rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full transition-all duration-500 ${
                                      product.stock < 20 ? "bg-red-500" : "bg-green-500"
                                    }`}
                                    style={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
                                  ></div>
                                </div>
                              </div>
                              <Button variant="outline" size="sm" className="rounded-none">
                                Update
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {showProductModal && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowProductModal(false)}
          >
            <motion.div
              className="bg-white dark:bg-black border border-mono-200 dark:border-mono-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">{selectedProduct ? "Edit Product" : "Add New Product"}</h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowProductModal(false)}
                    className="rounded-none"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="productName">Product Name</Label>
                      <Input
                        id="productName"
                        placeholder="Enter product name"
                        defaultValue={selectedProduct?.name || ""}
                        className="rounded-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="productSku">SKU</Label>
                      <Input
                        id="productSku"
                        placeholder="Enter SKU"
                        defaultValue={selectedProduct?.sku || ""}
                        className="rounded-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="productDescription">Description</Label>
                    <Textarea
                      id="productDescription"
                      placeholder="Enter product description"
                      className="rounded-none"
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="productPrice">Price ($)</Label>
                      <Input
                        id="productPrice"
                        type="number"
                        placeholder="0.00"
                        defaultValue={selectedProduct?.price || ""}
                        className="rounded-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="productStock">Stock Quantity</Label>
                      <Input
                        id="productStock"
                        type="number"
                        placeholder="0"
                        defaultValue={selectedProduct?.stock || ""}
                        className="rounded-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="productCategory">Category</Label>
                      <Input
                        id="productCategory"
                        placeholder="Enter category"
                        defaultValue={selectedProduct?.category || ""}
                        className="rounded-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Product Status</Label>
                    <RadioGroup defaultValue="active" className="flex gap-6">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="active" id="active" />
                        <Label htmlFor="active">Active</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="draft" id="draft" />
                        <Label htmlFor="draft">Draft</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="archived" id="archived" />
                        <Label htmlFor="archived">Archived</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label>Product Features</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="featured" />
                        <Label htmlFor="featured">Featured Product</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="bestseller" />
                        <Label htmlFor="bestseller">Best Seller</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="newArrival" />
                        <Label htmlFor="newArrival">New Arrival</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="onSale" />
                        <Label htmlFor="onSale">On Sale</Label>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Product Images</Label>
                    <div className="border-2 border-dashed border-mono-300 dark:border-mono-700 rounded-lg p-8 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-mono-500 dark:text-mono-400" />
                      <p className="text-sm text-mono-500 dark:text-mono-400">
                        Drag and drop images here, or click to browse
                      </p>
                      <Button variant="outline" className="mt-2 rounded-none">
                        Choose Files
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-6 border-t border-mono-200 dark:border-mono-800">
                    <Button variant="outline" onClick={() => setShowProductModal(false)} className="rounded-none">
                      Cancel
                    </Button>
                    <Button className="rounded-none">
                      <Save className="h-4 w-4 mr-2" />
                      {selectedProduct ? "Update Product" : "Create Product"}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order Modal */}
      <AnimatePresence>
        {showOrderModal && selectedOrder && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowOrderModal(false)}
          >
            <motion.div
              className="bg-white dark:bg-black border border-mono-200 dark:border-mono-800 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">Order Details</h2>
                  <Button variant="ghost" size="icon" onClick={() => setShowOrderModal(false)} className="rounded-none">
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium">Order ID</Label>
                      <p className="font-mono">{selectedOrder.id}</p>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Date</Label>
                      <p>{selectedOrder.date}</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-sm font-medium">Customer Information</Label>
                    <div className="mt-2 space-y-2">
                      <p className="font-medium">{selectedOrder.customer}</p>
                      <p className="text-sm text-mono-500 dark:text-mono-400">{selectedOrder.email}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <Label className="text-sm font-medium">Status</Label>
                      <div className="mt-2">
                        <span className={`inline-block px-2 py-1 text-xs ${getStatusColor(selectedOrder.status)}`}>
                          {selectedOrder.status}
                        </span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium">Payment Method</Label>
                      <p className="mt-2">{selectedOrder.payment}</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <Label className="text-sm font-medium">Order Summary</Label>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between">
                        <span>Items ({selectedOrder.items})</span>
                        <span>${selectedOrder.total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>Free</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span>${(selectedOrder.total * 0.08).toFixed(2)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-medium">
                        <span>Total</span>
                        <span>${(selectedOrder.total * 1.08).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-6 border-t border-mono-200 dark:border-mono-800">
                    <Button variant="outline" className="rounded-none">
                      <Mail className="h-4 w-4 mr-2" />
                      Email Customer
                    </Button>
                    <Button variant="outline" className="rounded-none">
                      <Truck className="h-4 w-4 mr-2" />
                      Update Shipping
                    </Button>
                    <Button className="rounded-none">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Order
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}