"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Edit2 } from "lucide-react";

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
import IconSets from "@/components/ui/icons/data/iconSets";
// import iconSets from '@/app/app/components/settings/icons/iconSets/iconSets.js';
// FIXME: https://twitter.com/lemcii/status/1659649371162419202?s=46&t=gqNnMIjMWXiG2Rbrr5gT6g
// Removing states would help maybe?
import ICONTAGS from  "@/components/ui/icons/data/iconTags";

type IconSets = Record<"value" | "logo" | "name" | "count" | "license" | "color" | "id" | "url" | "hsl" , string>;

const ICONSETS = [
  {
    id: '0',
    value: "aa",
    license: "Various",
    name: "all icons",
    url: "https://react-icons.github.io/react-icons/icons/",
    logo: "/icons/logos/png/homepages-me-logo-250x250.png",
    count: '48529',
    color: "#FFffff",
    hsl: "hsl(255, 100%, 100%)",
  },
  {
    id: '1',
    value: "ai",
    license: "MIT",
    name: "Ant Design Icons",
    url: "https://react-icons.github.io/react-icons/icons/ai/",
    logo: "/icons/logos/png/ai.png",
    count: '831',
    color: "#FF5733",
    hsl: "hsl(14, 100%, 60%)",
  },
  {
    id: '2',
    value: "bs",
    license: "MIT",
    name: "Bootstrap Icons",
    url: "https://react-icons.github.io/react-icons/icons/bs/",
    logo: "/icons/logos/png/bs.png",
    count: '2716',
    color: "#33FF57",
    hsl: "hsl(120, 100%, 60%)",
  },
  {
    id: '3',
    value: "bi",
    license: "MIT",
    name: "BoxIcons",
    url: "https://react-icons.github.io/react-icons/icons/bi/",
    logo: "/icons/logos/png/bi.png",
    count: '1634',
    color: "#5733FF",
    hsl: "hsl(249, 100%, 60%)",
  },
  {
    id: '4',
    value: "ci",
    license: "MPL-2.0 license",
    name: "Circum Icons",
    url: "https://react-icons.github.io/react-icons/icons/ci/",
    logo: "/icons/logos/png/ci.png",
    count: '288',
    color: "#FF33A6",
    hsl: "hsl(320, 100%, 60%)",
  },
  {
    id: '5',
    value: "cg",
    license: "MIT",
    name: "css.gg",
    url: "https://react-icons.github.io/react-icons/icons/cg/",
    logo: "/icons/logos/png/cg.png",
    count: '704',
    color: "#33A6FF",
    hsl: "hsl(200, 100%, 60%)",
  },
  {
    id: '6',
    value: "di",
    license: "MIT",
    name: "Devicons",
    url: "https://react-icons.github.io/react-icons/icons/di/",
    logo: "/icons/logos/png/di.png",
    count: '192',
    color: "#A633FF",
    hsl: "hsl(270, 100%, 60%)",
  },
  {
    id: '7',
    value: "fi",
    license: "MIT",
    name: "Feather",
    url: "https://react-icons.github.io/react-icons/icons/fi/",
    logo: "/icons/logos/png/fi.png",
    count: '287',
    color: "#FF8C33",
    hsl: "hsl(25, 100%, 60%)",
  },
  {
    id: '8',
    value: "fc",
    license: "MIT",
    name: "Flat Color Icons",
    url: "https://react-icons.github.io/react-icons/icons/fc/",
    logo: "/icons/logos/png/fc.png",
    count: '329',
    color: "#8CFF33",
    hsl: "hsl(94, 100%, 60%)",
  },
  {
    id: '9',
    value: "fa",
    license: "CC BY 4.0 License",
    name: "Font Awesome 5",
    url: "https://react-icons.github.io/react-icons/icons/fa/",
    logo: "/icons/logos/png/fa.png",
    count: '1611',
    color: "#338CFF",
    hsl: "hsl(210, 100%, 60%)",
  },
  {
    id: '10',
    value: "fa6",
    license: "CC BY 4.0 License",
    name: "Font Awesome 6",
    url: "https://react-icons.github.io/react-icons/icons/fa6/",
    logo: "/icons/logos/png/fa.png",
    count: '2044',
    color: "#FF33FF",
    hsl: "hsl(300, 100%, 60%)",
  },
  {
    id: '11',
    value: "gi",
    license: "CC BY 3.0",
    name: "Game Icons",
    url: "https://react-icons.github.io/react-icons/icons/gi/",
    logo: "/icons/logos/png/gi.png",
    count: '4040',
    color: "#33FFD1",
    hsl: "hsl(168, 100%, 60%)",
  },
  {
    id: '12',
    value: "go",
    license: "MIT",
    name: "Github Octicons icons",
    url: "https://react-icons.github.io/react-icons/icons/go/",
    logo: "/icons/logos/png/go.png",
    count: '264',
    color: "#FFD133",
    hsl: "hsl(47, 100%, 60%)",
  },
  {
    id: '13',
    value: "gr",
    license: "Apache License Version 2.0",
    name: "Grommet-Icons",
    url: "https://react-icons.github.io/react-icons/icons/gr/",
    logo: "/icons/logos/png/gr.png",
    count: '635',
    color: "#33FFE6",
    hsl: "hsl(174, 100%, 60%)",
  },
  {
    id: '14',
    value: "hi",
    license: "MIT",
    name: "Heroicons",
    url: "https://react-icons.github.io/react-icons/icons/hi/",
    logo: "/icons/logos/png/hi.png",
    count: '460',
    color: "#E633FF",
    hsl: "hsl(285, 100%, 60%)",
  },
  {
    id: '15',
    value: "hi2",
    license: "MIT",
    name: "Heroicons 2",
    url: "https://react-icons.github.io/react-icons/icons/hi2/",
    logo: "/icons/logos/png/hi.png",
    count: '888',
    color: "#FF3380",
    hsl: "hsl(340, 100%, 60%)",
  },
  {
    id: '16',
    value: "im",
    license: "CC BY 4.0 License",
    name: "IcoMoon Free",
    url: "https://react-icons.github.io/react-icons/icons/im/",
    logo: "/icons/logos/png/im.png",
    count: '491',
    color: "#FFFB33",
    hsl: "hsl(57, 100%, 60%)",
  },
  {
    id: '17',
    value: "lia",
    license: "MIT",
    name: "Icons8 Line Awesome",
    url: "https://react-icons.github.io/react-icons/icons/lia/",
    logo: "/icons/logos/png/fc.png",
    count: '1544',
    color: "#8C33FF",
    hsl: "hsl(263, 100%, 60%)",
  },
  {
    id: '18',
    value: "io",
    license: "MIT",
    name: "Ionicons 4",
    url: "https://react-icons.github.io/react-icons/icons/io/",
    logo: "/icons/logos/png/io.png",
    count: '696',
    color: "#FF3366",
    hsl: "hsl(348, 100%, 60%)",
  },
  {
    id: '19',
    value: "io5",
    license: "MIT",
    name: "Ionicons 5",
    url: "https://react-icons.github.io/react-icons/icons/io5/",
    logo: "/icons/logos/png/io.png",
    count: '1332',
    color: "#33FF99",
    hsl: "hsl(144, 100%, 60%)",
  },
  {
    id: '20',
    value: "lu",
    license: "ISC",
    name: "Lucide",
    url: "https://react-icons.github.io/react-icons/iconslu/",
    logo: "/icons/logos/png/lu.png",
    count: '1215',
    color: "#3380FF",
    hsl: "hsl(210, 100%, 60%)",
  },
  {
    id: '21',
    value: "md",
    license: "Apache License Version 2.0",
    name: "Material Design icons",
    url: "https://react-icons.github.io/react-icons/icons/md/",
    logo: "/icons/logos/png/md.png",
    count: '4341',
    color: "#FF3333",
    hsl: "hsl(0, 100%, 60%)",
  },
  {
    id: '22',
    value: "pi",
    license: "MIT",
    name: "Phosphor Icons",
    url: "https://react-icons.github.io/react-icons/icons/pi/",
    logo: "/icons/logos/png/pi.png",
    count: '9072',
    color: "#33FF4D",
    hsl: "hsl(134, 100%, 60%)",
  },
  {
    id: '23',
    value: "rx",
    license: "MIT",
    name: "Radix Icons",
    url: "https://react-icons.github.io/react-icons/icons/rx/",
    logo: "/icons/logos/png/rx.png",
    count: '318',
    color: "#FF338C",
    hsl: "hsl(336, 100%, 60%)",
  },
  {
    id: '24',
    value: "ri",
    license: "Apache License Version 2.0",
    name: "Remix Icon",
    url: "https://react-icons.github.io/react-icons/icons/ri/",
    logo: "/icons/logos/png/ri.png",
    count: '2860',
    color: "#33FFD6",
    hsl: "hsl(165, 100%, 60%)",
  },
  {
    id: '25',
    value: "si",
    license: "CC0 1.0 Universal",
    name: "Simple Icons",
    url: "https://react-icons.github.io/react-icons/icons/si/",
    logo: "/icons/logos/png/si.png",
    count: '3124',
    color: "#338CFF",
    hsl: "hsl(210, 100%, 60%)",
  },
  {
    id: '26',
    value: "sl",
    license: "MIT",
    name: "Simple Line Icons",
    url: "https://react-icons.github.io/react-icons/icons/sl/",
    logo: "/icons/logos/png/sl.png",
    count: '189',
    color: "#FF33EB",
    hsl: "hsl(314, 100%, 60%)",
  },
  {
    id: '27',
    value: "tb",
    license: "MIT",
    name: "Tabler Icons",
    url: "https://react-icons.github.io/react-icons/icons/tb/",
    logo: "/icons/logos/png/tb.png",
    count: '5237',
    color: "#FF3366",
    hsl: "hsl(348, 100%, 60%)",
  },
  {
    id: '28',
    value: "tfi",
    license: "MIT",
    name: "Themify Icons",
    url: "https://react-icons.github.io/react-icons/icons/tfi/",
    logo: "/icons/logos/png/tfi.png",
    count: '352',
    color: "#FF5733",
    hsl: "hsl(14, 100%, 60%)",
  },
  {
    id: '29',
    value: "ti",
    license: "CC BY-SA 3.0",
    name: "Typicons",
    url: "https://react-icons.github.io/react-icons/icons/ti/",
    logo: "/icons/logos/png/ti.png",
    count: '336',
    color: "#33FF9F",
    hsl: "hsl(154, 100%, 60%)",
  },
  {
    id: '30',
    value: "vsc",
    license: "CC BY 4.0 License",
    name: "VS Code Icons",
    url: "https://react-icons.github.io/react-icons/icons/vsc/",
    logo: "/icons/logos/png/vsc.png",
    count: '461',
    color: "#FFEB33",
    hsl: "hsl(46, 100%, 60%)",
  },
  {
    id: '31',
    value: "wi",
    license: "SIL OFL 1.1",
    name: "Weather Icons",
    url: "https://react-icons.github.io/react-icons/icons/wi/",
    logo: "/icons/logos/png/wi.png",
    count: '219',
    color: "#FFEB33",
    hsl: "hsl(46, 100%, 60%)",
  },
] satisfies IconSets[];

const badgeStyle = (color: string) => ({
  borderColor: `${color}20`,
  backgroundColor: `${color}30`,
  color,
});

export function FancyBox({
  className,
  value,
  selected,
  onChange,
  options,
}: {
  className?: string;
  value?: string[];
  selected?: string[]; // backward-compat
  onChange?: (values: string[]) => void;
  options?: IconSets[];
}) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [IconSets, setIconSets] = React.useState<IconSets[]>(options ?? ICONSETS);
  const [openCombobox, setOpenCombobox] = React.useState(false);
  const [openDialog, setOpenDialog] = React.useState(false);
  const [inputValue, setInputValue] = React.useState<string>("");
  const [selectedValues, setSelectedValues] = React.useState<IconSets[]>([
    ICONSETS[4],
  ]);

  const createIconSet = (name: string) => {
    const newIconSet = {
      value: name.toLowerCase(),
      name: name,
      color: "#FFFFFF",
      id: "32",
      license: "Default",
      url: "",
      hsl: "",
      count: "0",
      logo: "",
    };
    setIconSets((prev) => [...prev, newIconSet]);
    setSelectedValues((prev) => [...prev, newIconSet]);
    onChange?.([...(selectedValues.map((s) => s.value)), name.toLowerCase()]);
  };

  const toggleIconSet = (iconset: IconSets) => {
    setSelectedValues((currentIconSets) => {
      const next = !currentIconSets.includes(iconset)
        ? [...currentIconSets, iconset]
        : currentIconSets.filter((l) => l.value !== iconset.value);
      onChange?.(next.map((s) => s.value));
      return next;
    });
    inputRef?.current?.focus();
  };

  const updateIconSets = (iconset: IconSets, newIconSet: IconSets) => {
    setIconSets((prev) =>
      prev.map((f) => (f.value === iconset.value ? newIconSet : f))
    );
    setSelectedValues((prev) => {
      const next = prev.map((f) => (f.value === iconset.value ? newIconSet : f));
      onChange?.(next.map((s) => s.value));
      return next;
    });
  };

  const deleteIconSets = (iconset: IconSets) => {
    setIconSets((prev) => prev.filter((f) => f.value !== iconset.value));
    setSelectedValues((prev) => {
      const next = prev.filter((f) => f.value !== iconset.value);
      onChange?.(next.map((s) => s.value));
      return next;
    });
  };

  const onComboboxOpenChange = (value: boolean) => {
    inputRef.current?.blur(); // HACK: otherwise, would scroll automatically to the bottom of page
    setOpenCombobox(value);
  };

  // Sync internal lists from controlled props
  React.useEffect(() => {
    if (options && options.length) {
      setIconSets(options);
    }
  }, [options]);

  React.useEffect(() => {
    const external = value ?? selected;
    if (external && Array.isArray(external)) {
      const mapped = IconSets.filter((s) => external.includes(s.value));
      const curr = selectedValues.map((s) => s.value).join("|");
      const nextStr = mapped.map((s) => s.value).join("|");
      if (curr !== nextStr) setSelectedValues(mapped);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, selected, IconSets]);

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
              {selectedValues.length === 0 && "Select labels"}
              {selectedValues.length === 1 && selectedValues[0].name}
              {selectedValues.length === 2 &&
                selectedValues.map(({ name }) => name).join(", ")}
              {selectedValues.length > 2 &&
                `${selectedValues.length} icon sets selected`}
            </span>
            <ChevronsUpDown className="w-4 h-4 ml-2 opacity-50 shrink-0" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[300px] p-0 bg-black/60 backdrop-blur-md">
          <Command loop>
            <CommandInput
              ref={inputRef}
              placeholder="Search IconSets..."
              value={inputValue}
              onValueChange={setInputValue}
            />
            <CommandList>
              <CommandGroup className="max-h-[full] overflow-auto bg-black/40 backdrop-blur-md">
                {IconSets.map((iconset) => {
                  const isActive = selectedValues.includes(iconset);
                  return (
                    <CommandItem
                      className="cursor-pointer"
                      key={iconset.id}
                      value={iconset.value}
                      onSelect={() => toggleIconSet(iconset)}
                    >
                      {/* <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          isActive ? "opacity-100" : "opacity-0"
                        )}
                      /> */}
                      {isActive ? <CircleCheckBig /> : <Circle />}
                      <div className={`flex-1 cursor-pointer hover:bg-[`+iconset.hsl+`30] hover:border-1 hover:border-[`+iconset.hsl+`] hover:text-[`+iconset.hsl+`]`}>
                      <label className="flex items-center space-x-2">
                        <img src={iconset.logo} alt={`${iconset.name} logo`} className="w-4 h-4" />
                        <span className={`flex-1 cursor-pointer hover:bg-[`+iconset.color+`30] hover:border-1 hover:border-[`+iconset.color+`] hover:text-[`+iconset.color+`]`}>
                          {iconset.name} ({iconset.count})
                        </span>
                      </label>
                      </div>
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: `${iconset.color}30`, border: `1px solid ${iconset.color}` }}
                      />
                    </CommandItem>
                  );
                })}
                <CommandItemCreate
                  onSelect={() => {
                    createIconSet(inputValue);
                    onChange?.([...(selectedValues.map((s) => s.value)), inputValue.toLowerCase()]);
                  }}
                  {...{ inputValue, IconSets }}
                />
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
                  <div className={cn("mr-2 h-4 w-4")} />
                  <Edit2 className="mr-2 h-2.5 w-2.5" />
                  Edit Labels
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
              Change the label names or delete the labels. Create a label
              through the combobox though.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 px-6 py-2 -mx-6 overflow-scroll">
            {IconSets.map((iconset) => {
              return (
                <DialogListItem
                  key={iconset.value}
                  onDelete={() => deleteIconSets(iconset)}
                  onSubmit={(e: { preventDefault: () => void; target: any; }) => {
                    e.preventDefault();
                    const target = e.target as typeof e.target &
                      Record<"name" | "color", { value: string }>;
                    const newIconSet = {
                      value: target.value.value.toLowerCase(),
                      name: target.name.value,
                      color: target.color.value,
                      id: target.id.value,
                      logo: target.url.value,
                      hsl: target.hsl.value,
                      count: target.count.value,
                      license: target.license.value,
                      url: target.url.value,
                    };
                    updateIconSets(iconset, newIconSet);
                  }}
                  {...iconset}
                />
              );
            })}
          </div>
          <DialogFooter className="bg-opacity-40">
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="relative h-24 mt-3 -mb-24 overflow-y-auto">
        {selectedValues.map(({ name, id, logo, count, license, value, color }) => (
          <Badge
            key={id}
            variant="outline"
            style={badgeStyle(color)}
            className="mb-2 mr-2"
          >
            {name}
          </Badge>
        ))}
      </div>
    </div>
  );
}

const CommandItemCreate = ({
  inputValue,
  IconSets,
  onSelect,
}: {
  inputValue: string;
  IconSets: IconSets[];
  onSelect: () => void;
}) => {
  const hasNoIconSet = !IconSets
    .map(({ name }: IconSets) => name.toLowerCase())
    .includes(`${inputValue.toLowerCase()}`);

  const render = inputValue !== "" && hasNoIconSet;

  if (!render) return null;

  // BUG: whenever a space is appended, the Create-Button will not be shown.
  return (
    <CommandItem
      key={`${inputValue}`}
      value={`${inputValue}`}
      className="text-xs text-muted-foreground"
      onSelect={onSelect}
    >
      <div className={cn("mr-2 h-4 w-4")} />
      Create new label &quot;{inputValue}&quot;
    </CommandItem>
  );
};

const DialogListItem = ({
  value,
  name,
  color,
  onSubmit,
  onDelete,
}: IconSets & {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onDelete: () => void;
}) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [accordionValue, setAccordionValue] = React.useState<string>("");
  const [inputValue, setInputValue] = React.useState<string | number>(name);
  const [colorValue, setColorValue] = React.useState<string | number>(color);
  const disabled = name === inputValue && color === colorValue;

  React.useEffect(() => {
    if (accordionValue !== "") {
      inputRef.current?.focus();
    }
  }, [accordionValue]);

  return (
    <Accordion
      key={value}
      type="single"
      collapsible
      value={accordionValue}
      onValueChange={setAccordionValue}
    >
      <AccordionItem value={name}>
        <div className="flex items-center justify-between">
          <div>
            <Badge variant="outline" style={badgeStyle(color)}>
              {name}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <AccordionTrigger>Edit</AccordionTrigger>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                {/* REMINDER: size="xs" */}
                <Button variant="destructive" size="xs">
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    You are about to delete the label{" "}
                    <Badge variant="outline" style={badgeStyle(color)}>
                      {name}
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