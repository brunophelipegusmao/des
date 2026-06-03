/* ────────────────────────────────────────────────────────────
   Custom design-system components (Lamborghini-themed)
─────────────────────────────────────────────────────────────── */
export { Button as LamboButton } from "./components/button/button";
export type { ButtonProps as LamboButtonProps } from "./components/button/button";

export { Badge as LamboBadge } from "./components/badge/badge";
export type { BadgeProps as LamboBadgeProps } from "./components/badge/badge";

export { Card } from "./components/card/card";
export type { CardProps } from "./components/card/card";

export { Typography } from "./components/typography/typography";
export type { TypographyProps } from "./components/typography/typography";

export { Navigation } from "./components/navigation/navigation";
export type { NavigationProps } from "./components/navigation/navigation";

export { Hero } from "./components/hero/hero";
export type { HeroProps, HeroCta } from "./components/hero/hero";

export { SectionDivider } from "./components/section-divider/section-divider";
export type { SectionDividerProps } from "./components/section-divider/section-divider";

export { ProgressBar } from "./components/progress-bar/progress-bar";
export type { ProgressBarProps } from "./components/progress-bar/progress-bar";

/* ────────────────────────────────────────────────────────────
   shadcn/ui components
─────────────────────────────────────────────────────────────── */
export { Badge, badgeVariants } from "./components/ui/badge";
export { Button, buttonVariants } from "./components/ui/button";
export { Calendar } from "./components/ui/calendar";
export { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./components/ui/carousel";
export { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, useFormField } from "./components/ui/form";
export { HoverCard, HoverCardContent, HoverCardTrigger } from "./components/ui/hover-card";
export { Input } from "./components/ui/input";
export { Label } from "./components/ui/label";
export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "./components/ui/pagination";
export { Popover, PopoverContent, PopoverTrigger } from "./components/ui/popover";
export { Progress } from "./components/ui/progress";
export { RadioGroup, RadioGroupItem } from "./components/ui/radio-group";
export { ScrollArea, ScrollBar } from "./components/ui/scroll-area";
export { Separator } from "./components/ui/separator";
export { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "./components/ui/sheet";
export {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction,
  SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput,
  SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge,
  SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub,
  SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail,
  SidebarSeparator, SidebarTrigger, useSidebar,
} from "./components/ui/sidebar";
export { Skeleton } from "./components/ui/skeleton";
export { Toaster } from "./components/ui/sonner";
export { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "./components/ui/table";
export { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./components/ui/tooltip";

/* ────────────────────────────────────────────────────────────
   Custom UI components (no shadcn equivalent)
─────────────────────────────────────────────────────────────── */
export { Spinner } from "./components/ui/spinner";
export type { SpinnerProps } from "./components/ui/spinner";

export { ButtonGroup } from "./components/ui/button-group";
export type { ButtonGroupProps } from "./components/ui/button-group";

export { Field } from "./components/ui/field";
export type { FieldProps } from "./components/ui/field";

/* ────────────────────────────────────────────────────────────
   Utility
─────────────────────────────────────────────────────────────── */
export { cn } from "./lib/cn";
