import {
  File,
  ListFilter,
  PlusCircle,
  Search,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { LicenseStatus } from "@/lib/types"

const applications = [
  { id: "L001", brand_name: "BrandA", company_name: "Pharma Co", status: "Approved", license_number: "PPRD-12345", apply_date: "2023-09-01", approve_date: "2023-09-30" },
  { id: "L002", brand_name: "BrandB", company_name: "Health Inc", status: "Submitted to PPRD", license_number: "-", apply_date: "2023-09-15", approve_date: "-" },
  { id: "L003", brand_name: "BrandC", company_name: "BioMed", status: "Under Review", license_number: "-", apply_date: "2023-09-20", approve_date: "-" },
  { id: "L004", brand_name: "BrandD", company_name: "CureAll", status: "Document Received", license_number: "-", apply_date: "2023-10-05", approve_date: "-" },
  { id: "L005", brand_name: "BrandE", company_name: "Pharma Co", status: "Rejected", license_number: "-", apply_date: "2023-08-20", approve_date: "-" },
]

const statusVariant: { [key in LicenseStatus]: "default" | "secondary" | "destructive" | "outline" } = {
    "Document Requested": "outline",
    "Document Received": "outline",
    "Submitted to PPRD": "secondary",
    "Under Review": "secondary",
    Approved: "default",
    Rejected: "destructive"
}


export default function LicensesPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
            <div>
                <CardTitle>License Applications</CardTitle>
                <CardDescription>
                Track and manage all license applications.
                </CardDescription>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
            <Button variant="outline" size="sm" className="h-8 gap-1">
              <File className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Export
              </span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1">
                  <ListFilter className="h-3.5 w-3.5" />
                  <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                    Filter
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Filter by status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>
                  Approved
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Under Review</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                New Application
              </span>
            </Button>
          </div>
        </div>
        <div className="relative mt-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
            type="search"
            placeholder="Search by brand, company, license no..."
            className="w-full rounded-lg bg-background pl-8"
            />
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Brand Name</TableHead>
              <TableHead>Company Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>License No.</TableHead>
              <TableHead>Apply Date</TableHead>
              <TableHead>Approve Date</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.map((app) => (
                <TableRow key={app.id}>
                    <TableCell className="font-medium">{app.brand_name}</TableCell>
                    <TableCell>{app.company_name}</TableCell>
                    <TableCell>
                        <Badge variant={statusVariant[app.status as LicenseStatus]}>{app.status}</Badge>
                    </TableCell>
                    <TableCell>{app.license_number}</TableCell>
                    <TableCell>{app.apply_date}</TableCell>
                    <TableCell>{app.approve_date}</TableCell>
                    <TableCell>
                        <Button variant="outline" size="sm">View</Button>
                    </TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <div className="text-xs text-muted-foreground">
          Showing <strong>1-5</strong> of <strong>{applications.length}</strong> applications
        </div>
      </CardFooter>
    </Card>
  )
}
