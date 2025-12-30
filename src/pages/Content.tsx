import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Plus, Edit, Eye, Trash2, Clock, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContentItem {
  id: string;
  title: string;
  author: string;
  status: "draft" | "in_review" | "approved" | "published";
  category: string;
  lastModified: string;
  views: number;
}

const MOCK_CONTENT: ContentItem[] = [
  {
    id: "1",
    title: "Annual Policy Update 2025",
    author: "Priya Sharma",
    status: "published",
    category: "Policy",
    lastModified: "2 days ago",
    views: 1243,
  },
  {
    id: "2",
    title: "Service Guidelines Revision",
    author: "Rajesh Kumar",
    status: "in_review",
    category: "Guidelines",
    lastModified: "5 hours ago",
    views: 89,
  },
  {
    id: "3",
    title: "Citizen Services Portal Update",
    author: "Amit Patel",
    status: "draft",
    category: "Announcement",
    lastModified: "1 day ago",
    views: 0,
  },
  {
    id: "4",
    title: "Data Protection Framework",
    author: "Sunita Reddy",
    status: "approved",
    category: "Policy",
    lastModified: "3 days ago",
    views: 456,
  },
];

const statusConfig = {
  draft: { variant: "secondary" as const, label: "Draft" },
  in_review: { variant: "default" as const, label: "In Review" },
  approved: { variant: "default" as const, label: "Approved" },
  published: { variant: "default" as const, label: "Published" },
};

export default function Content() {
  const [content] = useState<ContentItem[]>(MOCK_CONTENT);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const { toast } = useToast();

  const filteredContent = content.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleEdit = (contentId: string) => {
    toast({
      title: "Edit Content",
      description: `Opening editor for content ${contentId}`,
    });
  };

  const handlePreview = (contentId: string) => {
    toast({
      title: "Preview Content",
      description: `Opening preview for content ${contentId}`,
    });
  };

  const handleDelete = (contentId: string) => {
    toast({
      title: "Delete Content",
      description: `Content ${contentId} deletion requires confirmation`,
      variant: "destructive",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Content Management</h1>
          <p className="text-muted-foreground">
            Create, edit, and manage portal content
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Content
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Draft", count: content.filter((c) => c.status === "draft").length },
          { label: "In Review", count: content.filter((c) => c.status === "in_review").length },
          { label: "Approved", count: content.filter((c) => c.status === "approved").length },
          { label: "Published", count: content.filter((c) => c.status === "published").length },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription>{stat.label}</CardDescription>
              <CardTitle className="text-3xl">{stat.count}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Content Items</CardTitle>
          <CardDescription>
            {filteredContent.length} of {content.length} items
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="in_review">In Review</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="published">Published</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Policy">Policy</SelectItem>
                <SelectItem value="Guidelines">Guidelines</SelectItem>
                <SelectItem value="Announcement">Announcement</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Modified</TableHead>
                  <TableHead>Views</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContent.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell>{item.author}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.category}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusConfig[item.status].variant}>
                        {statusConfig[item.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      <Clock className="mr-1 inline h-3 w-3" />
                      {item.lastModified}
                    </TableCell>
                    <TableCell>{item.views.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handlePreview(item.id)}
                          aria-label="Preview content"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(item.id)}
                          aria-label="Edit content"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(item.id)}
                          aria-label="Delete content"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredContent.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No content found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
