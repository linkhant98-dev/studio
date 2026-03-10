import { File, ListFilter } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline">Reports</h1>
          <p className="text-muted-foreground">
            Generate and export detailed system reports.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-1">
              <File className="h-3.5 w-3.5" />
              <span>Export as PDF</span>
            </Button>
            <Button className="gap-1">
              <File className="h-3.5 w-3.5" />
              <span>Export as Excel</span>
            </Button>
          </div>
      </div>

      <Tabs defaultValue="membership_status">
        <div className="flex items-center">
            <TabsList>
                <TabsTrigger value="membership_status">Membership Status</TabsTrigger>
                <TabsTrigger value="license_status">License Status</TabsTrigger>
                <TabsTrigger value="payments">Payments</TabsTrigger>
                <TabsTrigger value="expiring">Expiring Members</TabsTrigger>
            </TabsList>
            <div className="ml-auto flex items-center gap-2">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-7 gap-1 text-sm"
                    >
                        <ListFilter className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only">Filter</span>
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem checked>
                        Date Range
                    </DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem>
                        Association Type
                    </DropdownMenuCheckboxItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
        <TabsContent value="membership_status">
          <Card>
            <CardHeader>
              <CardTitle>Membership Status Report</CardTitle>
              <CardDescription>
                An overview of all memberships and their current status.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Member</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Expiry Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>John Doe</TableCell>
                    <TableCell>Individual</TableCell>
                    <TableCell>Approved</TableCell>
                    <TableCell>2023-01-15</TableCell>
                    <TableCell>2024-01-14</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Acme Inc.</TableCell>
                    <TableCell>Corporate</TableCell>
                    <TableCell>Approved</TableCell>
                    <TableCell>2022-03-20</TableCell>
                    <TableCell>2024-03-19</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        {/* Other tabs can be implemented similarly */}
      </Tabs>
    </div>
  )
}
