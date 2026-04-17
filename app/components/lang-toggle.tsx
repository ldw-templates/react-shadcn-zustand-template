import { Languages } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { dynamicActivate, defaultLocale } from "../lib/i18n";
import { useEffect, useState } from "react";

export function LangToggle() {
  const [currentLang, setCurrentLang] = useState(defaultLocale);

  useEffect(() => {
    setCurrentLang(localStorage.getItem("lang") || defaultLocale);
  }, []);

  const handleLanguageChange = async (lang: string) => {
    await dynamicActivate(lang);
    localStorage.setItem("lang", lang);
    setCurrentLang(lang);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Languages className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          className={currentLang === "en" ? "bg-accent" : ""}
          onClick={() => handleLanguageChange("en")}
        >
          English
        </DropdownMenuItem>
        <DropdownMenuItem
          className={currentLang === "zh" ? "bg-accent" : ""}
          onClick={() => handleLanguageChange("zh")}
        >
          中文
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
