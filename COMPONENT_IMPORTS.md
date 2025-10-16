# Component Import Reference

## Correct Import Patterns

### UI Components

#### Default Exports (use `import ComponentName`)

```javascript
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Input from "@/components/ui/Input";
import Progress from "@/components/ui/Progress"; // ✅ FIXED
import Avatar from "@/components/ui/Avatar";
```

#### Named Exports (use `import { ComponentName }`)

```javascript
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Loading";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/Dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/DropdownMenu";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/Select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { Toast, ToastProvider, ToastViewport } from "@/components/ui/Toast";
```

### Common Import Combinations

#### Interview Pages

```javascript
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Progress from "@/components/ui/Progress"; // ✅ Default export
import { Spinner } from "@/components/ui/Loading";
import { Clock, CheckCircle, ArrowRight } from "lucide-react";
```

#### Dashboard Pages

```javascript
import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { PlayCircle, TrendingUp, Clock, Target } from "lucide-react";
```

#### Forms

```javascript
"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Loading";
```

### Icons (Lucide React)

Always use named imports:

```javascript
import {
  Home,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Search,
  Bell,
  // ... etc
} from "lucide-react";
```

## Quick Fix Guide

### Error: "Export doesn't exist"

**Problem:**

```javascript
import { Progress } from "@/components/ui/Progress"; // ❌ Wrong
```

**Solution:**

```javascript
import Progress from "@/components/ui/Progress"; // ✅ Correct
```

### Error: "Default export not found"

**Problem:**

```javascript
import Card from "@/components/ui/Card"; // ❌ Wrong
```

**Solution:**

```javascript
import { Card } from "@/components/ui/Card"; // ✅ Correct
```

## Component Files Export Patterns

### Default Export Pattern

```javascript
// components/ui/Button.jsx
const Button = ({ children, ...props }) => {
  return <button {...props}>{children}</button>;
};

export default Button; // Default export
```

### Named Export Pattern

```javascript
// components/ui/Card.jsx
export const Card = ({ children, ...props }) => {
  return <div {...props}>{children}</div>;
};

export const CardHeader = ({ children, ...props }) => {
  return <div {...props}>{children}</div>;
};

// Multiple named exports
```

## All Fixed Files

✅ `app/interview/[id]/page.jsx` - Changed to default import
✅ `app/interview/[id]/results/page.jsx` - Changed to default import

## Testing Imports

Before using a component, verify its export type:

```bash
# Check the export
cat components/ui/ComponentName.jsx | grep "export"
```

Look for:

- `export default ComponentName` → Use default import
- `export const ComponentName` → Use named import
- `export { ComponentName }` → Use named import

---

**Status**: ✅ All import errors fixed  
**Last Updated**: October 17, 2025
