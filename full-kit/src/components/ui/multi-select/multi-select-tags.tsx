"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Edit2, CircleX } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { DialogClose } from "@radix-ui/react-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// import IconSets from "@/components/ui/dynamic-icons/icons/iconSets/iconSets.js"
// import iconSets from '@/app/app/components/settings/icons/iconSets/iconSets.js';
// import { indexOf } from "lodash";
// FIXME: https://twitter.com/lemcii/status/1659649371162419202?s=46&t=gqNnMIjMWXiG2Rbrr5gT6g
// Removing states would help maybe?
import ICONTAGS from "@/components/ui/icons/data/iconTags";

type IconTag = {
  Tag: string;
  Hex: string;
  RGB: string;
  Occurances: number;
};

const badgeStyle = (Hex: string) => ({
  borderColor: `${Hex}20`,
  backgroundColor: `${Hex}30`,
  color: `${Hex}`,
});

export function FancyTagsBox({
  className,
  value,
  selected,
  onChange,
  options,
}: {
  className?: string;
  value?: string[];
  selected?: string[]; // accepted for backward-compat
  onChange?: (values: string[]) => void;
  options?: Array<{ label: string; value: string; hex?: string }>; // accepted but not required
}) {
  // const [selectedTags, setSelectedTags] = React.useState<IconTags[]>([]);
  // const [tags, setTags] = React.useState<IconTags[]>([]);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [iconTags, setIconTags] = React.useState<IconTag[]>(ICONTAGS as IconTag[]);
  const [openCombobox, setOpenCombobox] = React.useState(false);
  const [openDialog, setOpenDialog] = React.useState(false);
  const [inputValue, setInputValue] = React.useState<string>("");
  const [selectedValues, setSelectedValues] = React.useState<IconTag[]>([]);

  // const [selectedValues, setSelectedValues] = React.useState<IconTag[]>([
  //   ICONTAGS[Math.floor(Math.random() * ICONTAGS.length)],
  // ]);
  // const [selectedValues, setSelectedValues] = React.useState<IconTag[]>([
  //   ICONTAGS[Math.floor(Math.random() * ICONTAGS.length)],
  // ]);

  const createIconTag = (name: string) => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;

    const newIconTag = {
      Tag: name.toLowerCase(),
      Occurances: 1,
      Hex: randomColor,
      RGB: randomColor,
    };

    setIconTags((prev: IconTag[]) => [...prev, newIconTag]);
    setSelectedValues((prev: IconTag[]) => {
      const next = [...prev, newIconTag];
      onChange?.(next.map((t) => t.Tag));
      return next;
    });
  };

  const toggleIconTag = (icontag: IconTag) => {
    setSelectedValues((currentIconTags) => {
      const next = !currentIconTags.includes(icontag)
        ? [...currentIconTags, icontag]
        : currentIconTags.filter((l) => l.Tag !== icontag.Tag);
      onChange?.(next.map((t) => t.Tag));
      return next;
    });
    inputRef?.current?.focus();
  };

  const updateIconTags = (icontag: IconTag, newIconTag: IconTag) => {
    setIconTags((prev: IconTag[]) =>
      prev.map((f: IconTag) => (f.Tag === icontag.Tag ? newIconTag : f))
    );
    setSelectedValues((prev: IconTag[]) => {
      const next = prev.map((f: IconTag) => (f.Tag === icontag.Tag ? newIconTag : f));
      onChange?.(next.map((t) => t.Tag));
      return next;
    });
  };

  const deleteIconTags = (icontag: IconTag) => {
    setIconTags((prev: IconTag[]) => prev.filter((f: IconTag) => f.Tag !== icontag.Tag));
    setSelectedValues((prev: IconTag[]) => {
      const next = prev.filter((f: IconTag) => f.Tag !== icontag.Tag);
      onChange?.(next.map((t) => t.Tag));
      return next;
    });
  };

  const onComboboxOpenChange = (value: boolean) => {
    inputRef.current?.blur(); // HACK: otherwise, would scroll automatically to the bottom of page
    setOpenCombobox(value);
  };

  // Sync internal selection from controlled prop
  React.useEffect(() => {
    const external = value ?? selected; // prefer value
    if (external && Array.isArray(external)) {
      // Map provided tag strings to our IconTag objects by Tag
      const mapped = iconTags.filter((t) => external.includes(t.Tag));
      // Only update if different to avoid loops
      const curr = selectedValues.map((t) => t.Tag).join("|");
      const nextStr = mapped.map((t) => t.Tag).join("|");
      if (curr !== nextStr) {
        setSelectedValues(mapped);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, selected, iconTags]);

  return (
    <div className="max-w-[15vw]">
      <Popover open={openCombobox} onOpenChange={onComboboxOpenChange}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={openCombobox}
            className={className}
          >
            <span className="truncate">
              {selectedValues.length === 0 && "Filter by tag"}
              {selectedValues.length === 1 && selectedValues[0].Tag}
              {selectedValues.length === 2 &&
                selectedValues.map(({ Tag }) => Tag).join(", ")}
              {selectedValues.length > 2 &&
                `${selectedValues.length} tags selected`}
            </span>
            <ChevronsUpDown className="w-4 h-4 ml-2 opacity-100 shrink-0" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[full] h-[full] p-2 bg-black/60 backdrop-blur-md">
          <Command loop>
            <CommandInput
              ref={inputRef}
              placeholder="Search Tags..."
              value={inputValue}
              onValueChange={setInputValue}
            />
            <CommandList>
              <CommandGroup className="max-h-[full] overflow-auto bg-black/40 backdrop-blur-md">
                {iconTags.map((iconTag) => {
                  const isActive = selectedValues.includes(iconTag);
                  return (
                    <CommandItem
                      key={iconTag.Tag}
                      value={iconTag.Tag}
                      onSelect={() => toggleIconTag(iconTag)}
                      className="text-white cursor-pointer hover:text-emerald-500 focus:text-emerald-500 active:text-emerald-500"
                    >
                      {isActive ? <CircleCheckBig /> : <Circle />}
                      {/* <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          isActive ? "opacity-100" : "opacity-0"
                        )}
                      /> */}
                      <div className="flex-1">{``+iconTag.Tag+` (`+iconTag.Occurances+`)`}</div>
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: `${iconTag.Hex}30`, border: `1px solid ${iconTag.Hex}` }}
                      />
                    </CommandItem>
                  );
                })}
                <CommandItemCreate
                  onSelect={() => createIconTag(inputValue)}
                  {...{ inputValue, iconTags}}                />
              </CommandGroup>
              <CommandSeparator className="bg-emerald-500" alwaysRender />
              <CommandGroup
              className=" bg-black/90 backdrop-blur-md"
              >
                <CommandItem
                  value={`:${inputValue}:`} // HACK: that way, the edit button will always be shown
                  className="text-xs text-muted-foreground hover:cursor-pointer"
                  onSelect={() => setOpenDialog(true)}
                >
                  <div className={cn("mr-2 h-4 w-4 cursor-pointer text-rose-500")} />
                  <Edit2 className="mr-2 h-2.5 w-2.5" />
                  Edit Tags
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <Dialog
        open={openDialog}
        onOpenChange={(open) => {
          if (!open) {
            setOpenCombobox(true);
          }
          setOpenDialog(open);
        }}
      >
        <DialogContent className="flex max-h-[90vh] flex-col bg-black/60 backdrop-blur-md">
          <DialogHeader>
            <DialogTitle>Edit Labels</DialogTitle>
            <DialogDescription>
              Change or delete tags to fine tune your search. Create a tag
              through the combobox.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 px-6 py-2 -mx-6 overflow-scroll">
          <div className="flex flex-wrap gap-2">
              {iconTags.map((iconTag) => (
                <div
                  key={iconTag.Tag}
                  className="flex items-center gap-2 px-2 py-1 text-sm rounded-lg"
                >
                  <Badge
                    variant="outline"
                    style={badgeStyle(iconTag.Hex)}
                    // style={{
                    //   borderColor: `${iconTag.Hex}20`,
                    //   backgroundColor: `${iconTag.Hex}30`,
                    //   color: `${iconTag.Hex}`,
                    // }}
                  >
                    {iconTag.Tag} ({iconTag.Occurances})
                  </Badge>
                  <Button
                    variant="destructive"
                    size="xs"
                    onClick={() => deleteIconTags(iconTag)}
                  >
                    Delete
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <DialogFooter className="bg-opacity-40">
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="relative h-24 mt-3 mb-3 overflow-y-auto">
        {selectedValues.map((iconTags) => (
          <Badge
            key={iconTags.Tag}
            variant="outline"
            style={badgeStyle(iconTags.Hex)}
            className="mb-2 mr-2"
          >
            {iconTags.Tag} ({iconTags.Occurances}) <span onClick={() => toggleIconTag(iconTags)}><CircleMinus /></span>
          </Badge>
        ))}
      </div>
    </div>
  );
}

const CommandItemCreate = ({
  inputValue,
  iconTags,
  onSelect,
}: {
  inputValue: string;
  iconTags: IconTag[];
  onSelect: () => void;
}) => {
  const hasNoIconTag =
    Array.isArray(iconTags) &&
    !iconTags
      .map(({ Tag }: IconTag) => Tag.toLowerCase())
      .includes(inputValue.toLowerCase().trim());

  const render = inputValue.trim() !== "" && hasNoIconTag;

  if (!render) return null;

  return (
    <CommandItem
      key={inputValue}
      value={inputValue}
      className="text-xs text-muted-foreground"
      onSelect={onSelect}
    >
      <div className={cn("mr-2 h-4 w-4 cursor-pointer text-rose-500")} />
      Create new label &quot;{inputValue}&quot;
    </CommandItem>
  );
};

const DialogListItem = ({
  Tag,
  Occurances,
  Hex,
  onSubmit,
  onDelete,
}: IconTag & {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onDelete: () => void;
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [accordionValue, setAccordionValue] = React.useState<string>("");
  const [inputValue, setInputValue] = React.useState<string | number>(Tag);
  const [colorValue, setColorValue] = React.useState<string | number>(Hex);
  const disabled = Tag === inputValue && Hex === colorValue;

  React.useEffect(() => {
    if (accordionValue !== "") {
      inputRef.current?.focus();
    }
  }, [accordionValue]);

  return (
    <Accordion
      key={Tag}
      type="single"
      collapsible
      value={accordionValue}
      onValueChange={setAccordionValue}
    >
      <AccordionItem value={Tag}>
        <div className="flex items-center justify-between">
          <div>
            <Badge variant="outline" style={badgeStyle(Hex)}>
              {Hex}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <AccordionTrigger>Edit</AccordionTrigger>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                {/* REMINDER: size="xs" */}
                <Button variant="default" size="xs">
                <CircleX size={12} />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    You are about to delete the tag{" "}
                    <Badge variant="outline" style={badgeStyle(Hex)}>
                      {Tag}
                    </Badge>{" "}
                    .
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={onDelete}>
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
        <AccordionContent>
          <form
            className="flex items-end gap-4"
            onSubmit={(e) => {
              onSubmit(e);
              setAccordionValue("");
            }}
          >
            <div className="grid w-full gap-3">
              <Label htmlFor="name">Label name</Label>
              <Input
                ref={inputRef}
                id="name"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="h-8"
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="color">Color</Label>
              <Input
                id="color"
                type="color"
                value={colorValue}
                onChange={(e) => setColorValue(e.target.value)}
                className="h-8 px-2 py-1"
              />
            </div>
            {/* REMINDER: size="xs" */}
            <Button type="submit" disabled={disabled} size="xs">
              Save
            </Button>
          </form>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

function hsl(arg0: number, arg1: number, arg2: number) {
    throw new Error("Function not implemented.");
}

const Circle = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 mr-2 lucide lucide-circle"
    >
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
};

const CircleCheckBig = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="#022C22"
      stroke="#10B981"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-circle-check-big mr-2 h-[18px] w-[18px]"
    >
      <path d="M21.801 10A10 10 0 1 1 17 3.335" />
      <path d="m9 11 3 3L22 4" />
    </svg>
  );
};

const CircleMinus = () => {
  return(
  <svg
  xmlns="http://www.w3.org/2000/svg"
  width="14"
  height="14"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
  className="lucide lucide-circle-minus text-white hover:cursor-pointer ml-2 -mr-2 w-[14px] h-[14px]">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 12h8"/>
  </svg>
  )
};