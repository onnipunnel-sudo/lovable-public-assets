import{o as Q}from"./rolldown-runtime-CqhhksZQ.js";import{i as ee,r as ne}from"./vendor-react-y4a1admm.js";import{AI as q,BK as E,Ik as F,MB as te,Ni as z,QC as ae,TH as C,ZB as p,db as $,gV as i,lU as D,qr as U}from"./app-shared-DOEB0Bip.js";import{t as w}from"./marketing-landing-app-shared-Cc6Kxa4K.js";import{ai as k}from"./i18n-fn/_eager-Dfva3Pt3.js";import{i as se,n as re,r as oe,t as ie}from"./i18n-fn/customControls-Rp0rEX1m.js";import{kw as T,mC as le,r as ce}from"./app-lazy-shared-BoIVKuDw.js";import{Yf as G}from"./dashboard-shared-DZkd_t5c.js";import{o as de}from"./dashboard-boot-icons-Bx6Qyx3G.js";import{t as me}from"./FolderPenIcon-CZKIIXvf.js";import{_f as ue,lf as pe}from"./dashboard-boot-shared-DZp3E3n9.js";import{Yo as be}from"./app-boot-CNjGjfsQ.js";import{t as I}from"./title-to-breadcrumb-7LVLp7G2.js";import{t as fe}from"./StorageBreadcrumbs-CqDwn4ac.js";import{t as Y}from"./FolderBreadcrumb-CZUyJPud.js";import{t as he}from"./FilesHeader-DiqH-cG5.js";import{t as ge}from"./SecurityDetailBreadcrumb-BBZc-5uJ.js";import{n as xe}from"./securityDetailCategory-rmoDIIIP.js";import{t as ve}from"./CustomChecksBreadcrumb-xypvQDBP.js";/* empty css                      */import{t as ke}from"./TemplateHero-BrUWhaqn.js";try{(function(){var n=typeof window<"u"?window:typeof global<"u"?global:typeof globalThis<"u"?globalThis:typeof self<"u"?self:{},t=new n.Error().stack;t&&(n._sentryDebugIds=n._sentryDebugIds||{},n._sentryDebugIds[t]="dacfcfb1-06b2-40b5-ba93-e8d0ffcfca00",n._sentryDebugIdIdentifier="sentry-dbid-dacfcfb1-06b2-40b5-ba93-e8d0ffcfca00")})()}catch{}var o=Q(ee(),1),ye=`import * as stylex from "@stylexjs/stylex";
import { useCallback, useMemo } from "react";

import { Breadcrumb } from "@lovable.dev/pulse/breadcrumb";
import { sensitiveTextProps } from "@lovable.dev/pulse/sensitive";

import * as m from "../../../i18n/messages";

const styles = stylex.create({
  breadcrumb: { flex: 1 },
});

interface Crumb {
  name: string;
  path: string;
}

interface StorageBreadcrumbsProps {
  bucketId: string;
  path: string;
  onPathChange: (newPath: string) => void;
  clearSelectedFile: () => void;
}

export const StorageBreadcrumbs = ({ bucketId, path, onPathChange, clearSelectedFile }: StorageBreadcrumbsProps) => {
  const breadcrumbs: Crumb[] = useMemo(() => {
    const sections = path.split("/").filter(Boolean);

    const breadcrumbItems: Crumb[] = [
      { name: bucketId, path: "" }, // Bucket name as top level
    ];

    sections.forEach((section, index) => {
      const breadcrumbPath = sections.slice(0, index + 1).join("/");
      breadcrumbItems.push({
        name: section,
        path: breadcrumbPath,
      });
    });

    return breadcrumbItems;
  }, [path, bucketId]);

  const handleBreadcrumbClick = useCallback(
    (breadcrumbPath: string) => {
      onPathChange(breadcrumbPath);
      clearSelectedFile();
    },
    [onPathChange, clearSelectedFile],
  );

  return (
    <Breadcrumb
      aria-label={m.breadcrumb_label()}
      overflowLabel={m.common_showMore()}
      sx={styles.breadcrumb}
      items={breadcrumbs.map((breadcrumb, index) => {
        const item = {
          key: \`path:\${breadcrumb.path}\`,
          label: breadcrumb.name,
          ...sensitiveTextProps(),
        };
        return index === breadcrumbs.length - 1
          ? item
          : { ...item, onClick: () => handleBreadcrumbClick(breadcrumb.path) };
      })}
    />
  );
};
`,W=`import { DropdownMenu } from "@lovable.dev/pulse/dropdown-menu";
import { FolderArrowOutIcon } from "@lovable.dev/pulse/icons/FolderArrowOutIcon";
import { FolderPenIcon } from "@lovable.dev/pulse/icons/FolderPenIcon";
import { FolderPlusIcon } from "@lovable.dev/pulse/icons/FolderPlusIcon";
import { PersonPlusIcon } from "@lovable.dev/pulse/icons/PersonPlusIcon";
import { PlusIcon } from "@lovable.dev/pulse/icons/PlusIcon";
import { ShareIcon } from "@lovable.dev/pulse/icons/ShareIcon";
import { TrashIcon } from "@lovable.dev/pulse/icons/TrashIcon";
import type { MenuActionList } from "@lovable.dev/pulse/menu-actions";

import { ICON_BUTTON_GLYPH, ICON_BUTTON_SX } from "#shared/components/iconButtonGlyph";
import { usePermissions } from "#shared/lib/permissions/usePermission";
import { useIsLovableAdmin } from "#shared/lib/user/useIsLovableAdmin";
import type { PermissionType } from "#shared/types/permissions";

import * as m from "../../i18n/messages";
const iconMap = {
  trash: TrashIcon,
  folder_pen: FolderPenIcon,
  plus: PlusIcon,
  folder_arrow_out: FolderArrowOutIcon,
  folder_plus: FolderPlusIcon,
  share: ShareIcon,
  person_plus: PersonPlusIcon,
} as const;

const MENU_GROUPS = ["add", "manage", "danger"] as const;
type MenuGroup = (typeof MENU_GROUPS)[number];

export type MenuItem = {
  label: string;
  icon: keyof typeof iconMap;
  group: MenuGroup;
  onClick: () => void;
  /** Omitted for items the caller has already access-checked. */
  permission?: PermissionType;
  variant?: "default" | "destructive";
};

type FolderActionsMenuProps = {
  items: MenuItem[];
};

export function FolderActionsMenu({ items }: FolderActionsMenuProps) {
  const { permissions } = usePermissions();
  const isLovableAdmin = useIsLovableAdmin();
  const allowed = (item: MenuItem) => !item.permission || isLovableAdmin || permissions.includes(item.permission);

  // Separators between groups; the menu drops the ones a permission-emptied group leaves behind.
  const actions: MenuActionList = MENU_GROUPS.flatMap((group) => [
    { type: "separator" as const, key: \`\${group}-separator\` },
    ...items
      .filter((item) => item.group === group && allowed(item))
      .map((item) => ({
        label: item.label,
        icon: iconMap[item.icon],
        variant: item.variant,
        onClick: item.onClick,
      })),
  ]);

  return (
    <DropdownMenu
      triggerType="ellipsis"
      aria-label={m.dashboard_folderActionsMenu()}
      trigger={{
        size: "default",
        sx: ICON_BUTTON_SX,
        slotProps: { icon: { sx: ICON_BUTTON_GLYPH.hover } },
        "data-testid": "dashboard-folder-actions-trigger",
      }}
      slotProps={{ panel: { align: "start" } }}
      actions={actions}
    />
  );
}
`,J=`import type { ReactNode } from "react";

import * as stylex from "@stylexjs/stylex";
import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import type { TitleToBreadcrumbProps } from "@lovable.dev/pulse/title-to-breadcrumb";
import { TitleToBreadcrumb } from "@lovable.dev/pulse/title-to-breadcrumb";

import type { FolderResponse } from "#shared/lib/api/folders";
import { getFolderBackHref, getFolderPath } from "#shared/lib/folderUtils";
import { useOnBeforeNavigateTo } from "#shared/lib/router";

import * as m from "../../i18n/messages";

const PROJECTS_KEY = "projects";
const LOADING_KEY = "loading";
const RETURN_WINDOW_MS = 2000;
const styles = stylex.create({
  projectsTrail: { flex: 1 },
});

let leftFolder: { at: number; trail: TitleToBreadcrumbProps["items"] } | null = null;

/** The trail of the folder just left, so the Projects page can dissolve it while its title grows back. */
function useReturnFromFolder() {
  // Read during render but cleared in an effect: StrictMode runs the initializer twice and must see the same trail.
  const [trail] = useState(() =>
    leftFolder && Date.now() - leftFolder.at < RETURN_WINDOW_MS ? leftFolder.trail : null,
  );
  useEffect(() => {
    leftFolder = null;
  }, []);
  return trail;
}

/** Defers the route's entrance motion until its heavy first commit has painted. */
function usePaintedAfterMount() {
  const reducedMotion = useReducedMotion();
  const [painted, setPainted] = useState(false);
  useEffect(() => {
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setPainted(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, []);
  return painted || reducedMotion;
}

function projectsItem() {
  return { key: PROJECTS_KEY, label: m.dashboard_projectsTitle(), link: { to: getFolderBackHref(undefined) } };
}

export function ProjectsBreadcrumb() {
  const returningTrail = useReturnFromFolder();
  const painted = usePaintedAfterMount();

  return (
    <TitleToBreadcrumb
      aria-label={m.breadcrumb_label()}
      overflowLabel={m.dashboard_folderShowHiddenFolders()}
      sx={styles.projectsTrail}
      items={[projectsItem(), ...(returningTrail ?? [])]}
      currentKey={!painted && returningTrail?.length ? returningTrail[returningTrail.length - 1].key : PROJECTS_KEY}
    />
  );
}

type FolderBreadcrumbProps = {
  folders: FolderResponse[] | undefined;
  /** Undefined while folders load: the Projects root still shrinks, with a placeholder for the name. */
  currentFolder: FolderResponse | undefined;
  actions: ReactNode;
};

export function FolderBreadcrumb({ folders, currentFolder, actions }: FolderBreadcrumbProps) {
  const ancestors = currentFolder && folders ? getFolderPath(currentFolder.id, folders).slice(0, -1) : [];
  const painted = usePaintedAfterMount();
  const trail: TitleToBreadcrumbProps["items"] = currentFolder
    ? [...ancestors, currentFolder].map((folder) => ({
        key: folder.id,
        label: folder.name,
        link: { to: getFolderBackHref(folder) },
        sensitive: true,
        translate: "no",
      }))
    : [{ key: LOADING_KEY, label: m.common_loading(), skeleton: true }];

  // Recorded at navigation start: an unmount cleanup runs after the Projects page has already rendered.
  // Only a return to Projects replays the trail; any other destination clears it.
  useOnBeforeNavigateTo((pathname) => {
    leftFolder = currentFolder && pathname === getFolderBackHref(undefined) ? { at: Date.now(), trail } : null;
  });

  return (
    <div aria-busy={!currentFolder} className="min-w-0 flex-1">
      <TitleToBreadcrumb
        aria-label={m.breadcrumb_label()}
        overflowLabel={m.dashboard_folderShowHiddenFolders()}
        items={[projectsItem(), ...trail]}
        currentKey={painted ? (currentFolder?.id ?? LOADING_KEY) : PROJECTS_KEY}
        slotAfter={painted ? actions : undefined}
      />
    </div>
  );
}
`,H=`import type { ComponentType } from "react";

import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

import { cn } from "@lovable.dev/pulse";
import { Breadcrumb } from "@lovable.dev/pulse/breadcrumb";
import { Button } from "@lovable.dev/pulse/button";
import { ChevronLeftIcon } from "@lovable.dev/pulse/icons/ChevronLeftIcon";
import { ImageIcon } from "@lovable.dev/pulse/icons/ImageIcon";
import { fg, space } from "@lovable.dev/pulse/stylex/theme.stylex";

import { getCarouselItems } from "#shared/components/CreateProjectProfile/util/util";
import { Image } from "#shared/components/Image";

import * as m from "../../i18n/messages";
import { useCreateOrEditProfileContext } from "./CreateOrEditProjectProfileContext";

export interface ScaledIframeProps {
  src: string;
  scale?: number;
  showLoading?: boolean;
  disablePointerEvents?: boolean;
}

export interface ProductPagePreviewProps {
  ScaledIframe: ComponentType<ScaledIframeProps>;
}

export const ProductPagePreview = ({ ScaledIframe }: ProductPagePreviewProps) => {
  const { form, projectUrl, activeTab } = useCreateOrEditProfileContext();
  const formFields = form.watch();
  const { name, tagline, icon, hide_preview, thumbnail, about } = formFields;

  const imagesRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (activeTab === "details") {
      // First tab: scroll to top
      containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (activeTab === "images" && imagesRef.current) {
      // Middle tab: scroll to the images section
      const container = containerRef.current;
      const imagesTop = imagesRef.current.offsetTop;
      const containerHeight = container.clientHeight;
      const imagesHeight = imagesRef.current.clientHeight;

      // Center the images section, but only scroll vertically
      const scrollTop = imagesTop - (containerHeight - imagesHeight) / 2;
      container.scrollTo({ top: scrollTop, left: 0, behavior: "smooth" });
    }

    if (activeTab === "about") {
      // Last tab: scroll to bottom
      const scrollHeight = containerRef.current.scrollHeight;
      containerRef.current.scrollTo({ top: scrollHeight, behavior: "smooth" });
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeTab !== "about" || !containerRef.current) return;

    // Scroll to bottom when about content changes (user is typing)
    const scrollHeight = containerRef.current.scrollHeight;
    containerRef.current.scrollTo({ top: scrollHeight, behavior: "smooth" });
  }, [about, activeTab]);

  return (
    <div className="w-1/2">
      <div
        style={{
          backgroundImage: "url('/img/create-product-page/create-bg.webp')",
          backgroundSize: "cover",
          backgroundPositionY: "top",
          backgroundPositionX: "left",
        }}
        className="rounded-2 relative flex h-full w-full max-w-full flex-col justify-center overflow-hidden py-16"
      >
        <div
          ref={containerRef}
          className="bg-primary-pulse rounded-3 flex max-h-[450px] max-w-full translate-x-16 flex-col overflow-y-hidden px-8 py-8"
        >
          <div className="pointer-events-none flex flex-row items-center justify-start gap-2 pb-2 opacity-50">
            <Button
              rounded
              sx={styles.mockBack}
              aria-label={m.createProjectProfile_mockBackAriaLabel()}
              disabled
              icon={ChevronLeftIcon}
            />
            {/* Decorative mock inside a pointer-events-none preview — hidden from the a11y tree. */}
            <div aria-hidden="true" inert className="min-w-0 flex-1">
              <Breadcrumb
                aria-label={m.createProjectProfile_breadcrumbAriaLabel()}
                overflowLabel={m.common_showMore()}
                items={[
                  { label: m.createProjectProfile_breadcrumbApps() },
                  { label: name ? name : m.createProjectProfile_previewNameFallback() },
                ]}
              />
            </div>
          </div>
          <div className="pt-3">
            <div className="flex flex-row items-center gap-3">
              <div
                className={cn(
                  "bg-muted-stack rounded-2 flex size-11 flex-col items-center justify-center overflow-hidden transition-opacity duration-200 ease-in-out",
                  activeTab === "details" ? "opacity-100" : "opacity-50",
                )}
              >
                {icon ? (
                  <Image src={icon} alt={m.createProjectProfile_projectIconAlt()} fill />
                ) : (
                  <ImageIcon sx={styles.placeholderIcon} />
                )}
              </div>
              <div className={cn("flex w-4/5 flex-col", activeTab === "details" ? "opacity-100" : "opacity-50")}>
                <h1 className="text-xl/[23px] break-words">
                  {name ? name : m.createProjectProfile_previewNameFallback()}
                </h1>
                <p className="text-tertiary-pulse text-sm break-words">
                  {tagline ? tagline : m.createProjectProfile_previewTaglineFallback()}
                </p>
              </div>
            </div>
          </div>
          <div
            ref={imagesRef}
            className={cn(
              "py-2 transition-opacity duration-200 ease-in-out",
              activeTab === "images" ? "opacity-100" : "opacity-50",
            )}
          >
            <div className="rounded-2 flex aspect-[16/9] w-full py-4">
              {projectUrl && !hide_preview && (
                <ScaledIframe showLoading disablePointerEvents src={projectUrl} scale={0.5} />
              )}
              {hide_preview &&
                (thumbnail ? (
                  <Image className="rounded-2" src={thumbnail} alt={m.createProjectProfile_thumbnailAlt()} fill />
                ) : (
                  <div className="rounded-2 bg-primary-pulse flex h-full w-full items-center justify-center">
                    {m.createProjectProfile_thumbnailFallback()}
                  </div>
                ))}
            </div>
            <div className="flex gap-2 overflow-x-hidden p-1">
              {getCarouselItems(formFields, projectUrl).map((item, i) => {
                switch (item.type) {
                  case "preview": {
                    return (
                      <div
                        key={\`\${item.url}-\${i}\`}
                        className={cn(
                          "rounded-1.5 relative aspect-[5/3] h-20 flex-shrink-0",
                          i === 0 && "outline outline-2 outline-offset-2 outline-[var(--fg-primary)]",
                        )}
                      >
                        <ScaledIframe showLoading disablePointerEvents src={item.url} scale={0.25} />
                      </div>
                    );
                  }
                  case "image": {
                    return (
                      <div
                        key={\`\${item.url}-\${i}\`}
                        className={cn(
                          "bg-primary-pulse rounded-1.5 relative aspect-[5/3] h-20 flex-shrink-0 overflow-hidden",
                          i === 0 && "outline outline-2 outline-offset-2 outline-[var(--fg-primary)]",
                        )}
                      >
                        <Image src={item.url} alt={m.createProjectProfile_imageAlt({ index: item.index })} fill />
                      </div>
                    );
                  }
                  case "placeholder":
                    return (
                      <div
                        className={cn(
                          "bg-primary-pulse text-tertiary-pulse rounded-1.5 flex aspect-[5/3] h-20 flex-shrink-0 items-center justify-center text-xs",
                          i === 0 && "outline outline-2 outline-offset-2 outline-[var(--fg-primary)]",
                        )}
                        key={\`placeholder-\${item.index}\`}
                      >
                        {m.createProjectProfile_imageAlt({ index: item.index })}
                      </div>
                    );
                }
              })}
            </div>
          </div>
          <div
            ref={aboutRef}
            className={cn(
              "pt-4 transition-opacity duration-200 ease-in-out",
              activeTab === "about" ? "opacity-100" : "opacity-50",
            )}
          >
            <h2 className="pb-4">{m.createProjectProfile_about()}</h2>
            <div className="prose dark:prose-invert text-sm">
              <ReactMarkdown allowedElements={["p", "h3", "h4", "strong", "em", "ul", "ol", "li", "hr"]} skipHtml>
                {about ?? ""}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = stylex.create({
  placeholderIcon: { color: fg.tertiary },
  mockBack: { height: space["5"], width: space["5"] },
});
`,we=`import type { StyleXStyles } from "@stylexjs/stylex";
import type { ReactNode, Ref } from "react";

import * as stylex from "@stylexjs/stylex";
import { useCallback, useId, useRef } from "react";

import { cn } from "@lovable.dev/pulse";
import { Breadcrumb } from "@lovable.dev/pulse/breadcrumb";
import { Button } from "@lovable.dev/pulse/button";
import {
  DropdownMenuRoot,
  DropdownMenuPanel,
  DropdownMenuItem,
  DropdownMenuTriggerButton,
} from "@lovable.dev/pulse/dropdown-menu/compositional";
import { HoverScrollText } from "@lovable.dev/pulse/hover-scroll-text";
import { ChevronLeftIcon } from "@lovable.dev/pulse/icons/ChevronLeftIcon";
import { sensitiveTextProps } from "@lovable.dev/pulse/sensitive";
import { Skeleton } from "@lovable.dev/pulse/skeleton";
import { conditions } from "@lovable.dev/pulse/stylex/conditions.stylex";
import { duration, ease, fg, space } from "@lovable.dev/pulse/stylex/theme.stylex";
import { TooltipContent, TooltipRoot, TooltipTrigger } from "@lovable.dev/pulse/tooltip/compositional";
import { VisuallyHidden } from "@lovable.dev/pulse/visually-hidden";

import { SensitiveText } from "#shared/components/Sensitive";
import { useNativeLeadingControl } from "#shared/lib/native/useNativeDashboardUnderlay";
import { useIsArtifactPanelHost } from "#shared/lib/views/artifactPanelHostContext";
import { useSimpleViewPage } from "#shared/lib/views/components/viewBar/ViewActions";
import { ViewPagePath } from "#shared/lib/views/components/viewBar/ViewPagePath";

import * as m from "../i18n/messages";
import { filesHeaderBackMarker } from "./filesHeader.stylex";

const hoverFeedback = \`var(--hover-duration, \${duration.feedback})\`;
// Tailwind's \`transition-colors\` list.
const colorTransition =
  "color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to";

const styles = stylex.create({
  backButton: { flexShrink: 0, touchAction: "manipulation" },
  backIcon: {
    color: {
      default: fg.tertiary,
      [conditions.hover]: { default: null, [stylex.when.ancestor(":hover", filesHeaderBackMarker)]: "currentColor" },
    },
    transitionProperty: { default: colorTransition, [conditions.reducedMotion]: "none" },
    transitionTimingFunction: ease["out-cubic"],
    transitionDelay: "0ms",
    transitionDuration: {
      default: hoverFeedback,
      [conditions.hover]: {
        default: null,
        ":hover": "0ms",
        [stylex.when.ancestor(":hover", filesHeaderBackMarker)]: "0ms",
      },
      ":is(:active, :focus-visible)": "0ms",
      ":has(:focus-visible)": "0ms",
      [conditions.reducedMotion]: "0ms",
    },
    // tailwindcss-animate's \`duration-0\` also sets this.
    animationDuration: {
      default: null,
      [conditions.hover]: { default: null, [stylex.when.ancestor(":hover", filesHeaderBackMarker)]: "0s" },
    },
  },
  navigationPanel: { maxWidth: "calc(100vw - 2rem)" },
  skeletonH4W24: {
    height: space["4"],
    width: space["24"],
  },
  menuItemTouchManipulation: {
    touchAction: "manipulation",
  },
  menuItemMinH11: {
    minHeight: {
      default: space["11"],
      [conditions.coarsePointer]: space["12"],
    },
  },
  menuTriggerButtonMaxWFullMinW0: {
    maxWidth: "100%",
    minWidth: space["0"],
    touchAction: "manipulation",
  },
});

type FilesHeaderLink = { key: string; label: string; onClick: () => void };

export interface FilesHeaderProps {
  title: string;
  titleSuffix?: string;
  titleLoading?: boolean;
  /** Sits right after the title, outside the heading. */
  titleAccessory?: ReactNode;
  /** Shown as a tooltip on hovering the title and read after it by assistive tech. */
  titleDescription?: string;
  /** Renders the title in the crumbs' muted colour, for a placeholder rather than a real name. */
  titleMuted?: boolean;
  headingId?: string;
  headingRef?: Ref<HTMLHeadingElement>;
  layoutRef?: Ref<HTMLDivElement>;
  compact: boolean;
  compactNavigation?: boolean;
  onBack?: () => void;
  navigation?: { label: string; items: readonly FilesHeaderLink[] };
  breadcrumbs?: readonly FilesHeaderLink[];
  /** Ends the title with a slash, marking it as a container like the crumbs before it. */
  trailingSeparator?: boolean;
  /** Under the simple views contract the page draws its own h2 with \`headingId\` and \`headingRef\`, so this draws none. */
  headingInPage?: boolean;
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export type FilesPanelHeaderProps = Pick<
  FilesHeaderProps,
  "onBack" | "navigation" | "breadcrumbs" | "headingRef" | "compactNavigation"
>;

export function FilesHeader({
  title,
  titleSuffix,
  titleLoading,
  titleAccessory,
  titleDescription,
  titleMuted = false,
  headingId,
  headingRef,
  layoutRef,
  compact,
  compactNavigation = compact,
  onBack,
  navigation,
  breadcrumbs,
  trailingSeparator = false,
  headingInPage = false,
  actions,
  children,
  className,
}: FilesHeaderProps) {
  // An artifact panel insets its content for the side safe areas itself.
  const isArtifactPanelHost = useIsArtifactPanelHost();
  const isSimpleViewPage = useSimpleViewPage();
  const keepsNativeLeadingClear = useNativeLeadingControl() && compact && !isArtifactPanelHost;
  const titleId = useId();
  const navigationLabelId = useId();
  const descriptionId = useId();
  // The suffix stays pinned after the scrolling name, so the extension never scrolls out of view.
  const titleContent = titleLoading ? (
    <>
      <VisuallyHidden>{title}</VisuallyHidden>
      <Skeleton aria-hidden="true" sx={styles.skeletonH4W24} />
    </>
  ) : (
    <>
      <HoverScrollText>{title}</HoverScrollText>
      {/* Decorative: the panel's metadata already conveys the file type to AT. */}
      {titleSuffix && (
        <span aria-hidden="true" className="text-quaternary-pulse shrink-0 font-normal">
          {titleSuffix}
        </span>
      )}
    </>
  );
  const titleSpan = (className: string, labelled = true) => {
    const span = (
      <span
        id={labelled ? titleId : undefined}
        data-files-header-title
        className={cn("flex min-w-0 items-center", className)}
      >
        {titleContent}
      </span>
    );
    if (!titleDescription) return <SensitiveText>{span}</SensitiveText>;
    return (
      <TooltipRoot>
        <SensitiveText>
          <TooltipTrigger render={span} />
        </SensitiveText>
        <TooltipContent side="bottom">{titleDescription}</TooltipContent>
      </TooltipRoot>
    );
  };
  const titleDescriptionText = titleDescription && <VisuallyHidden>{titleDescription}</VisuallyHidden>;
  const separator = (
    <span aria-hidden="true" className="text-quaternary-pulse shrink-0 px-0.5 opacity-60 select-none">
      /
    </span>
  );
  const navigationHeading = useRef<HTMLHeadingElement | null>(null);
  const navigationMenu = useRef<HTMLDivElement | null>(null);
  const registerNavigationControl = useCallback((control: HTMLButtonElement | null) => {
    if (!control) return;
    const heading = control.closest("header")?.querySelector<HTMLHeadingElement>("h2") ?? null;
    navigationHeading.current = heading;
    return () => {
      if (document.activeElement === control) heading?.focus({ preventScroll: true });
    };
  }, []);

  // Under the simple views contract a page over the library hands its path to the view bar and draws no bar of its
  // own. The view's name stands for the library. A trail that starts at All collections keeps that page as a crumb.
  const links = breadcrumbs ?? [];
  const startsAtLibrary = links[0]?.key === "library";
  const toLibrary = startsAtLibrary
    ? links[0]?.onClick
    : navigation?.items.find((item) => item.key === "library")?.onClick;
  if (isSimpleViewPage && links.length > 0 && toLibrary) {
    const parents = startsAtLibrary ? links.slice(1) : links;
    const viewName = m.editorNav_viewName_files();
    // A page that is named as the view itself, such as the error fallback, adds nothing to the path.
    const namesView = parents.length === 0 && title === viewName;
    return (
      <>
        <ViewPagePath
          viewName={viewName}
          onUp={toLibrary}
          crumbs={
            namesView
              ? []
              : [
                  ...parents.map((link) => ({ key: link.key, label: link.label, onSelect: link.onClick })),
                  { key: "current", label: \`\${title}\${titleSuffix ?? ""}\` },
                ]
          }
        />
        {/* The heading stays for assistive tech and as the place focus lands after a move between pages. */}
        {!headingInPage && (
          <VisuallyHidden>
            <h2
              id={headingId}
              ref={headingRef}
              tabIndex={-1}
              aria-describedby={titleDescription ? descriptionId : undefined}
            >
              {title}
              {titleSuffix}
            </h2>
            {titleDescription && (
              <span id={descriptionId} hidden>
                {titleDescription}
              </span>
            )}
          </VisuallyHidden>
        )}
        {children && <div className="min-w-0 px-2">{children}</div>}
      </>
    );
  }

  return (
    <header
      className={cn("bg-base-pulse border-translucent-pulse relative z-20 flex shrink-0 flex-col border-b", className)}
    >
      <div
        ref={layoutRef}
        className={cn(
          "flex h-12 min-w-0 items-center gap-1 py-1",
          compact && !isArtifactPanelHost ? "max-md:px-safe-2 md:px-2" : "px-2",
        )}
      >
        {/* A slot under the app's 44pt corner button, which sits 10px from the screen edge, 2px right of the row. */}
        {keepsNativeLeadingClear && <div aria-hidden className="ml-0.5 size-11 shrink-0 md:hidden" />}
        {onBack && (
          <Button
            ref={registerNavigationControl}
            variant={compact ? "ghost" : "text"}
            size={compact ? "md" : "default"}
            icon={ChevronLeftIcon}
            aria-label={m.shared_back()}
            sx={[filesHeaderBackMarker, styles.backButton] as StyleXStyles}
            slotProps={{ icon: { sx: !compact && styles.backIcon } }}
            onClick={onBack}
          />
        )}
        <div data-files-header-content className="min-w-0 flex-1">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <div className="flex min-w-0 items-center">
              <Breadcrumb
                aria-label={m.filesWorkspace_breadcrumb()}
                overflowLabel={m.common_showMore()}
                separator="slash"
                preserveRoot
                activeItem={{
                  as: "h2",
                  id: headingId,
                  ref: headingRef,
                  tabIndex: -1,
                  "aria-describedby": titleDescription ? descriptionId : undefined,
                }}
                items={[
                  ...(compactNavigation ? [] : breadcrumbs.map((crumb) => ({ ...crumb, ...sensitiveTextProps() }))),
                  {
                    key: "current",
                    slotAfter:
                      trailingSeparator || titleAccessory ? (
                        <>
                          {trailingSeparator && separator}
                          {titleAccessory}
                        </>
                      ) : undefined,
                    label: titleSpan(cn(titleMuted && "text-tertiary-pulse"), false),
                    truncationMode: "ellipsis",
                  },
                ]}
              />
              {titleDescription && (
                <span id={descriptionId} hidden>
                  {titleDescription}
                </span>
              )}
            </div>
          ) : (
            <div className="flex min-w-0 items-center">
              <h2
                id={headingId}
                ref={headingRef}
                tabIndex={-1}
                aria-labelledby={titleId}
                className={cn(
                  "focus-outline-pulse min-w-0 text-base font-medium text-balance",
                  titleMuted && "text-tertiary-pulse",
                )}
              >
                {navigation && navigation.items.length > 0 ? (
                  <DropdownMenuRoot>
                    <DropdownMenuTriggerButton
                      ref={registerNavigationControl}
                      variant="ghost"
                      size={compact ? "lg" : "default"}
                      sx={styles.menuTriggerButtonMaxWFullMinW0}
                      aria-labelledby={\`\${titleId} \${navigationLabelId}\`}
                    >
                      <SensitiveText>
                        <span id={titleId} data-files-header-title className="flex min-w-0 items-center">
                          {titleContent}
                        </span>
                      </SensitiveText>
                      <VisuallyHidden id={navigationLabelId}>{navigation.label}</VisuallyHidden>
                    </DropdownMenuTriggerButton>
                    <SensitiveText>
                      <DropdownMenuPanel
                        ref={navigationMenu}
                        align="start"
                        sx={styles.navigationPanel}
                        finalFocus={() => {
                          const heading = navigationHeading.current;
                          const active = document.activeElement;
                          if (
                            active !== document.body &&
                            !heading?.contains(active) &&
                            !navigationMenu.current?.contains(active)
                          )
                            return false;
                          return heading?.querySelector<HTMLButtonElement>("button") ?? heading ?? false;
                        }}
                      >
                        {navigation.items.map((item) => (
                          <DropdownMenuItem
                            key={item.key}
                            sx={[styles.menuItemTouchManipulation, compact && styles.menuItemMinH11]}
                            onClick={item.onClick}
                          >
                            <span className="min-w-0 truncate">{item.label}</span>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuPanel>
                    </SensitiveText>
                  </DropdownMenuRoot>
                ) : (
                  titleSpan("px-2")
                )}
              </h2>
              {titleDescriptionText}
              {titleAccessory}
            </div>
          )}
          {children && <div className="min-w-0 px-2">{children}</div>}
        </div>
        {actions && (
          <div data-files-header-actions className="flex shrink-0 items-center gap-1">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}
`,je={x11uh68p:"x11uh68p",$$css:!0},e=ne();function Ce(){const[n,t]=(0,o.useState)(!1),[a,r]=(0,o.useState)(!1),[c,m]=(0,o.useState)(!1),[s,d]=(0,o.useState)(!0),[b,l]=(0,o.useState)(!1),[h,g]=(0,o.useState)(!1),u=xe(c?void 0:"access_control");return(0,e.jsxs)("section",{id:"security-checks-breadcrumbs",className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsx)(p.Title,{as:"h3",size:"lg",children:"Security details and custom checks"}),(0,e.jsx)(p.Body,{as:"p",size:"sm",children:"Production breadcrumbs with static categories. Tab to clipped labels to reveal them. Change the finding to check the single polite announcement. Preserved categories use the pattern's one-third width cap, replacing security's 40% cap. Custom-check creation controls remain beside the trail and wrap at narrow widths."}),(0,e.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,e.jsxs)(i,{size:"sm",onClick:()=>t(!n),children:["Long labels: ",n?"On":"Off"]}),(0,e.jsxs)(i,{size:"sm",onClick:()=>r(!a),children:["Width: ",a?"280":"960","px"]}),(0,e.jsxs)(i,{size:"sm",onClick:()=>m(!c),children:["Category: ",c?"None":"Access control"]}),(0,e.jsx)(i,{size:"sm",onClick:()=>g(!h),label:"Change finding"}),(0,e.jsxs)(i,{size:"sm",onClick:()=>d(!s),children:["Custom check: ",s?"Create":"Edit"]})]}),(0,e.jsxs)(C,{sx:Pe.manager,style:{width:a?280:960,container:"custom-checks-manager / inline-size"},children:[(0,e.jsx)(ge,{category:{...u,label:n?`${u.label} and organization-wide authorization policies`:u.label},title:h?"Public access to customer records":n?"Missing authorization checks on confidential workspace records and billing exports":"Missing authorization checks"}),(0,e.jsxs)("div",{className:"ccm-single-heading","data-creating":s,children:[(0,e.jsx)(ve,{title:s?se():n?"Require approval before exporting confidential customer and workspace billing records":"Require export approval"}),s&&(0,e.jsx)(pe,{"data-ccm-method":!0,"aria-label":ie(),size:"sm",value:b?"form":"describe",items:[{value:"describe",label:re()},{value:"form",label:oe()}],onValueChange:x=>l(x==="form")})]})]})]})}var Pe={manager:{k1xSpc:"x78zum5",ks0D6T:"x193iq5w",k7Eaqz:"x1ifmvyd",kXwgrk:"xdt5ytf",kOIVth:"x1kamee0",khm7nJ:null,k1C7PZ:null,kmVPX3:"xks9w96",kg3NbH:null,kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,k8WAf4:null,kLKAdn:null,kGO01o:null,$$css:!0}};function Te(){const[n,t]=(0,o.useState)(!0),[a,r]=(0,o.useState)("Category and subcategory"),[c,m]=(0,o.useState)(!1),[s,d]=(0,o.useState)("center"),[b,l]=(0,o.useState)(700);return(0,e.jsxs)("section",{id:"template-hero-case",className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsx)(p.Title,{as:"h3",size:"lg",children:"Template hero"}),(0,e.jsx)(p.Body,{as:"p",size:"sm",children:"The production hero from /templates. Toggle the breadcrumb without moving the heading. Check centered and left layouts, then use Tab to reach links and reveal clipped labels. Ancestor links open the template catalog."}),(0,e.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,e.jsx)(i,{size:"sm","aria-pressed":n,onClick:()=>t(!n),label:"Show breadcrumb"}),["No category","Category only","Category and subcategory","Missing category slug"].map(h=>(0,e.jsx)(i,{size:"sm","aria-pressed":a===h,onClick:()=>r(h),children:h},h)),(0,e.jsx)(i,{size:"sm","aria-pressed":c,onClick:()=>m(!c),label:"Long labels"}),(0,e.jsxs)(i,{size:"sm",onClick:()=>d(s==="center"?"left":"center"),children:["Alignment · ",s]}),(0,e.jsxs)(i,{size:"sm",onClick:()=>l(b===700?360:700),children:["Width · ",b,"px"]})]}),(0,e.jsx)(C,{sx:Ne.frame,style:{width:b},children:(0,e.jsx)(ke,{showBreadcrumb:n,alignment:s,category:a==="No category"?void 0:c?"Business operations and internal team tools":"Internal tools",categorySlug:a==="Missing category slug"?void 0:"internal-tools",categoryH1:"Internal tools",subcategory:a==="Category and subcategory"||a==="Missing category slug"?c?"Customer relationship management and sales operations":"CRM":void 0})})]})}var Ne={frame:{kaIpWk:"xepd53",krdFHd:null,kfmiAY:null,kVL7Gh:null,kT0f0o:null,kIxVMA:null,ksF3WI:null,kqGeR4:null,kYm2EN:null,ks0D6T:"x193iq5w",k7Eaqz:"x1ifmvyd",kg3NbH:"x1obbcdd",kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,$$css:!0}},Se="backfill_workspace_connector_permissions_for_existing_projects",K="Slack",S="Pete’s Test Folder",f={alignStart:{kSGwAc:"xqcrz7y",$$css:!0},previewBack:{kzqmXN:"x10y5r3o",kZKoxP:"x1op0psf",$$css:!0},panel:{kaIpWk:"xepd53",krdFHd:null,kfmiAY:null,kVL7Gh:null,kT0f0o:null,kIxVMA:null,ksF3WI:null,kqGeR4:null,kYm2EN:null,k1xSpc:"x78zum5",k7Eaqz:"x1ifmvyd",kXwgrk:"xdt5ytf",kOIVth:"xsczzc9",khm7nJ:null,k1C7PZ:null,kmVPX3:"xks9w96",kg3NbH:null,kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,k8WAf4:null,kLKAdn:null,kGO01o:null,$$css:!0},frame:{kaIpWk:"xepd53",krdFHd:null,kfmiAY:null,kVL7Gh:null,kT0f0o:null,kIxVMA:null,ksF3WI:null,kqGeR4:null,kYm2EN:null,ks0D6T:"x193iq5w",kmVPX3:"xks9w96",kg3NbH:null,kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,k8WAf4:null,kLKAdn:null,kGO01o:null,$$css:!0},column:{k1xSpc:"x78zum5",k7Eaqz:"x1ifmvyd",kXwgrk:"xdt5ytf",kOIVth:"xsczzc9",khm7nJ:null,k1C7PZ:null,kmVPX3:"xks9w96",kg3NbH:null,kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,k8WAf4:null,kLKAdn:null,kGO01o:null,$$css:!0},frameWide:{kaIpWk:"xepd53",krdFHd:null,kfmiAY:null,kVL7Gh:null,kT0f0o:null,kIxVMA:null,ksF3WI:null,kqGeR4:null,kYm2EN:null,ks0D6T:"x193iq5w",k7Eaqz:"x1ifmvyd",kmVPX3:"x1n8i94b",kg3NbH:null,kuDDbn:null,kE3dHu:null,kP0aTx:null,kpe85a:null,k8WAf4:null,kLKAdn:null,kGO01o:null,$$css:!0},breakWords:{kHjlTd:"x1mzt3pk",$$css:!0},needsAddressingIcon:{keoZOQ:"x1yx62xt",$$css:!0},link:{kMnn75:"xujl8zx",$$css:!0},sectionLink:{kMnn75:"xujl8zx",kcSHmL:"x3pynha",$$css:!0},folderActionsIcon:{kMwMTN:"x13i4ht9 xh6fwrg",$$css:!0},breadcrumb:{kUk6DE:"x98rzlu",kzQI83:null,kmuXW:null,kCS8Yb:null,$$css:!0},breadcrumbSpaced:{k1K539:"xcw4953",$$css:!0}};function N({title:n,audience:t,source:a,productRoute:r,current:c,currentTitle:m="Product version",pattern:s,currentCode:d,patternCode:b,needsAddressing:l,children:h}){return(0,e.jsxs)("section",{className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsxs)("div",{className:E("grid min-w-0 gap-4",l&&"lg:grid-cols-2"),children:[(0,e.jsxs)("div",{className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,e.jsx)(p.Title,{as:"h3",size:"lg",children:n}),(0,e.jsx)($,{intent:t==="internal"?"attention":"default",children:t==="internal"?"Internal only · Not customer-facing":"Customer-facing"})]}),(0,e.jsxs)("div",{className:"flex min-w-0 flex-col gap-1",children:[(0,e.jsxs)(p.Body,{as:"p",size:"xs",sx:f.breakWords,children:["Source: ",a]}),(0,e.jsxs)(p.Body,{as:"p",size:"xs",sx:f.breakWords,children:["Product route:"," ",(0,e.jsx)(D,{href:r.href,newTab:!0,sx:f.link,UNSAFE_className:"underline-offset-2",children:r.href})]}),(0,e.jsx)(p.Body,{as:"p",size:"xs",children:r.steps})]})]}),l&&(0,e.jsxs)("div",{className:"flex min-w-0 flex-col gap-2",children:[(0,e.jsx)(p.Title,{as:"h4",size:"sm",children:"Needs addressing"}),(0,e.jsx)("ul",{className:"space-y-2",children:l.map(g=>(0,e.jsxs)("li",{className:"flex items-start gap-2",children:[(0,e.jsx)(te,{size:"small","aria-hidden":!0,sx:f.needsAddressingIcon}),(0,e.jsx)(p.Body,{size:"sm",children:g})]},g))})]})]}),h,(0,e.jsx)("div",{className:E("grid min-w-0 gap-4",s&&"lg:grid-cols-2"),children:[{title:m,content:c,code:d},...s&&b?[{title:"Pattern version",content:s,code:b}]:[]].map(g=>(0,e.jsxs)(C,{sx:f.panel,children:[(0,e.jsx)(p.Title,{as:"h4",size:"sm",children:g.title}),(0,e.jsx)("div",{className:"min-w-0 overflow-x-auto pb-2",children:g.content}),(0,e.jsx)(T,{code:g.code,language:"tsx",header:{label:`${n} · ${g.title}`,wrapToggle:!0},maxHeight:320})]},g.title))})]})}function Ie(){return(0,e.jsx)(N,{currentTitle:"Pattern version",currentCode:B.WidthCasePattern,title:"Admin maintenance job breadcrumb",audience:"internal",source:"web/modules/admin/pages/maintenance-jobs/components/MaintenanceJobPage.tsx",productRoute:{href:"https://lovable.dev/lovable-admin/maintenance-jobs",steps:"Open a maintenance job to see its breadcrumb. Requires admin access."},current:(0,e.jsx)(w,{overflowLabel:k(),"aria-label":"Admin pattern",sx:f.breadcrumbSpaced,labelWidth:"wide",items:[{label:"Maintenance jobs",link:{to:"/lovable-admin/maintenance-jobs"}},{label:Se}]})})}function Be(){const[n,t]=(0,o.useState)(2);return(0,e.jsx)(N,{currentTitle:"Pattern version",currentCode:B.ConnectorCasePattern,title:"A single line with shrinking ancestor links",audience:"customer",source:"web/modules/connectors/settings/dialog/ConnectorsSettingsView.tsx",productRoute:{href:"https://lovable.dev/dashboard?connectors=",steps:"Open Slack, then choose Add connection. The resulting breadcrumb ends in New connection. Available connectors depend on your workspace."},current:(0,e.jsx)("div",{className:"border-primary-pulse flex min-h-14 items-center gap-2 border-b-[length:var(--border-default)] px-4 py-3 md:min-h-10 md:py-2 md:pr-2 md:pl-6",children:(0,e.jsx)(w,{overflowLabel:k(),"aria-label":"Connector pattern",separator:"slash",sx:f.breadcrumb,items:[n>0?{label:"Connectors",icon:F,onClick:()=>t(0)}:{label:"Connectors",icon:F},...n===2?[{label:K,onClick:()=>t(1)}]:[],...n>0?[{label:n===2?"New connection":K}]:[]]})}),children:(0,e.jsx)(i,{sx:f.alignStart,size:"sm",onClick:()=>t(2),label:"Reset connector trail"})})}function Le(){const[n,t]=(0,o.useState)(280),[a,r]=(0,o.useState)("campaigns/autumn/launch/source-images"),[c,m]=(0,o.useState)(!0),s=["brand-assets",...a.split("/").filter(Boolean)],d=b=>{r(b),m(!1)};return(0,e.jsx)(N,{currentCode:ye,patternCode:B.StorageCasePattern,title:"Collapsed ancestors with a navigation menu",audience:"customer",source:"web/modules/cloud/view/sections/storage/StorageBreadcrumbs.tsx",productRoute:{href:"https://lovable.dev/dashboard/projects",steps:"Open a project with Cloud enabled, then Cloud → Storage → a bucket → nested folders. The breadcrumb appears inside the bucket. This entry route lets you choose a project you can access."},current:(0,e.jsx)("div",{className:"max-w-full",style:{width:n},children:(0,e.jsx)(fe,{bucketId:"brand-assets",path:a,onPathChange:r,clearSelectedFile:()=>m(!1)})}),pattern:(0,e.jsx)("div",{className:"max-w-full",style:{width:n},children:(0,e.jsx)(w,{"aria-label":"Storage pattern",overflowLabel:"Show hidden folders",items:s.map((b,l)=>l<s.length-1?{key:l,label:b,onClick:()=>d(s.slice(1,l+1).join("/"))}:{key:l,label:b})})}),children:(0,e.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,e.jsxs)(i,{size:"sm",onClick:()=>t(n===280?480:n===480?180:280),children:["Cycle both widths · ",n,"px"]}),(0,e.jsx)(i,{onClick:()=>{r("campaigns/autumn/launch/source-images"),m(!0)},label:"Reset deep path"}),(0,e.jsx)(p.Body,{size:"sm","aria-live":"polite",children:c?"Example file selected":"Selection cleared by navigation"})]})})}function Fe({label:n,actions:t,entered:a,onRoot:r}){return(0,e.jsx)(I,{overflowLabel:k(),"aria-label":"Breadcrumb",title:{size:"xl"},items:[{key:"projects",label:"Projects",onClick:r},{key:"folder",label:n}],currentKey:a?"folder":"projects",slotAfter:a?t:void 0})}function Ae(){const[n,t]=(0,o.useState)(!0),[a,r]=(0,o.useState)(S),[c,m]=(0,o.useState)(""),s={id:"lab-folder",workspace_id:"lab-workspace",name:a,visibility:U.Workspace,created_at:0,updated_at:0,created_by:"lab-user"},d=(0,e.jsx)(G,{triggerType:"ellipsis","aria-label":"Folder actions",trigger:{size:"default",sx:je,slotProps:{icon:{sx:f.folderActionsIcon}},"data-testid":"dashboard-folder-actions-trigger"},slotProps:{panel:{align:"start"}},actions:[{label:"Add projects",icon:ae,onClick:()=>m("Add projects")},{label:"New subfolder",icon:le,onClick:()=>m("New subfolder")},{type:"separator"},{label:"Edit folder",icon:me,onClick:()=>m("Edit folder")},{label:"Move folder",icon:de,onClick:()=>m("Move folder")},{type:"separator"},{label:"Delete folder",icon:ue,variant:"destructive",onClick:()=>m("Delete folder")}]});return(0,e.jsxs)(N,{currentCode:J+`

`+W.slice(W.indexOf("  return (")),patternCode:B.FolderCasePattern.replace('currentKey="folder"',`currentKey="${n?"folder":"projects"}"`).replace("slotAfter={<DropdownMenu",`slotAfter={${n?"":"false && "}<DropdownMenu`),title:"Animated items, a title and adjacent actions",audience:"customer",source:"web/modules/dashboard/components/Navbar/FolderBreadcrumb.tsx; web/modules/dashboard/components/Navbar/FolderActionsMenu.tsx",productRoute:{href:"https://lovable.dev/dashboard/projects",steps:"Open any folder. Its header contains Projects → the folder name and the actions menu. Click Projects and re-enter the folder to see the animation."},current:n?(0,e.jsx)(Y,{folders:[s],currentFolder:s,actions:d}):(0,e.jsx)("div",{className:"flex min-h-8 items-center",children:(0,e.jsx)("h1",{className:"text-primary-pulse shrink-0 origin-left text-xl font-medium",children:"Projects"})}),pattern:(0,e.jsx)(Fe,{label:a,actions:d,entered:n,onRoot:()=>t(!1)}),children:[(0,e.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,e.jsx)(i,{size:"sm",onClick:()=>t(!n),children:n?"Back to Projects":"Open folder"}),(0,e.jsx)(i,{size:"sm",onClick:()=>r(a===S?"October launch assets and campaign planning":S),label:"Toggle name"})]}),c&&(0,e.jsxs)(p.Body,{size:"sm","aria-live":"polite",children:["Selected action: ",c,". Open the product to use its dialog."]})]})}function Me(){const n=(0,e.jsxs)("div",{className:"pointer-events-none flex flex-row items-center justify-start gap-2 pb-2 opacity-50",children:[(0,e.jsx)(i,{rounded:!0,sx:f.previewBack,"aria-label":"Back",disabled:!0,icon:q}),(0,e.jsx)("div",{"aria-hidden":"true",inert:!0,children:(0,e.jsx)(w,{overflowLabel:k(),"aria-label":"Breadcrumb",items:[{label:"Apps"},{label:"Design tools"}]})})]});return(0,e.jsx)(N,{currentCode:H.slice(H.indexOf('          <div className="pointer-events-none'),H.indexOf('          <div className="pt-3">')),title:"A decorative preview outside the accessibility tree",audience:"customer",source:"web/modules/editor/components/CreateProjectProfile/ProductPagePreview.tsx",productRoute:{href:"https://lovable.dev/dashboard/projects",steps:"Open a published project and use its project menu to create a product page. The breadcrumb is in the preview inside that dialog. The menu entry depends on publication status and edit permissions."},current:n})}function _e(){const[n,t]=(0,o.useState)(420),a=[180,280,420,640,960],[r,c]=(0,o.useState)(6),[m,s]=(0,o.useState)(!1),[d,b]=(0,o.useState)(!1),[l,h]=(0,o.useState)(!1),g=["Home","Workspace","Campaigns","Autumn","Launch","Assets"].slice(0,r).map((u,x)=>{const y={key:u,label:m?`${u} for the international product launch`:u,slotAfter:d&&(x===1||x===r-1)?(0,e.jsx)($,{children:"Shared"}):void 0};return x<r-1?{...y,onClick:()=>c(x+1)}:y});return(0,e.jsxs)("section",{className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsx)(p.Title,{as:"h3",size:"lg",children:"Automatic overflow"}),(0,e.jsx)("div",{className:"flex flex-wrap gap-2",children:a.map(u=>(0,e.jsxs)(i,{size:"sm","aria-pressed":n===u,onClick:()=>t(u),children:[u,"px"]},u))}),(0,e.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,e.jsx)(i,{size:"sm",onClick:()=>c(6),label:"Deep trail"}),(0,e.jsx)(i,{size:"sm",onClick:()=>c(2),label:"Two items"}),(0,e.jsx)(i,{size:"sm",onClick:()=>c(1),label:"One item"}),(0,e.jsx)(i,{size:"sm",onClick:()=>c(0),label:"Empty trail"}),(0,e.jsx)(i,{size:"sm","aria-pressed":m,onClick:()=>s(!m),label:"Long labels"}),(0,e.jsx)(i,{size:"sm","aria-pressed":d,onClick:()=>b(!d),label:"Item accessories"}),(0,e.jsxs)(i,{size:"sm","aria-pressed":l,onClick:()=>h(!l),children:["Preserve root · ",l?"On":"Off"]})]}),(0,e.jsxs)(i,{size:"sm",sx:f.alignStart,onClick:()=>t(a[(a.indexOf(n)+1)%a.length]),children:["Cycle width · ",n,"px"]}),(0,e.jsxs)(C,{sx:f.frame,style:{width:n},children:[(0,e.jsx)(w,{overflowLabel:k(),"aria-label":"Auto overflow demo",items:g,preserveRoot:l}),r===0&&(0,e.jsx)(p.Body,{size:"sm",children:"No breadcrumb rendered."})]}),(0,e.jsx)(T,{code:B.AutoOverflow.replace('  aria-label="Breadcrumb"',`  aria-label="Breadcrumb"
  preserveRoot={${l}}`),language:"tsx",header:{label:"Automatic overflow",wrapToggle:!0},maxHeight:400})]})}function He(){const[n,t]=(0,o.useState)(280),[a,r]=(0,o.useState)(0);return(0,e.jsxs)("section",{className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsx)(p.Title,{as:"h3",size:"lg",children:"Navigation modes"}),(0,e.jsxs)(i,{size:"sm",sx:f.alignStart,onClick:()=>t(n===280?960:280),children:["Cycle navigation width · ",n,"px"]}),(0,e.jsx)(C,{sx:f.frame,style:{width:n},children:(0,e.jsx)(be,{children:(0,e.jsx)(w,{overflowLabel:k(),"aria-label":"Navigation modes",items:[{label:"Native link",link:{href:"/pulse/testing/breadcrumb?navigation=native#breadcrumb-lab"}},{label:"Router link",link:{to:"/pulse/testing/breadcrumb?navigation=router#breadcrumb-lab"}},{label:"Native new tab",link:{href:"/pulse/testing/breadcrumb?navigation=native-tab",newTab:!0}},{label:"Router new tab",link:{to:"/pulse/testing/breadcrumb?navigation=router-tab",newTab:!0}},{label:"Folder action",onClick:()=>r(c=>c+1)},{label:"Current page"}]})})}),(0,e.jsxs)(p.Body,{size:"sm","aria-live":"polite",children:["Folder actions: ",a]}),(0,e.jsx)(T,{language:"tsx",header:{label:"Explicit navigation",wrapToggle:!0},code:`<Breadcrumb
  overflowLabel={m.common_showMore()}
  aria-label="Breadcrumb"
  items={[
    { label: "Website", href: "https://lovable.dev", newTab: true },
    { label: "Projects", to: "/projects" },
    { label: "Parent folder", onClick: onOpenParent },
    { label: "Current page" },
  ]}
/>`})]})}function R({id:n,title:t,description:a,children:r}){return(0,e.jsxs)("section",{id:n,"aria-labelledby":`${n}-title`,className:"flex min-w-0 scroll-mt-24 flex-col gap-10",children:[(0,e.jsxs)("div",{className:"border-translucent-pulse flex flex-col gap-2 border-b pb-6",children:[(0,e.jsx)(p.Title,{as:"h2",size:"xl",id:`${n}-title`,children:t}),(0,e.jsx)(p.Body,{size:"sm",children:a})]}),(0,e.jsx)("div",{className:"flex min-w-0 flex-col gap-20",children:r})]})}function mn(){return(0,e.jsx)(ce,{children:(0,e.jsxs)("div",{id:"breadcrumb-lab",className:"flex min-w-0 flex-col gap-24",children:[(0,e.jsx)("nav",{"aria-label":"Lab sections",className:"flex flex-wrap gap-6",children:[["spikes","Spikes"],["addressed","Addressed"],["not-breadcrumbs","Not breadcrumb migrations"]].map(([n,t])=>(0,e.jsx)(D,{href:`#breadcrumb-${n}`,sx:f.sectionLink,children:(0,e.jsx)(p.Control,{children:t})},n))}),(0,e.jsxs)(R,{id:"breadcrumb-spikes",title:"Spikes",description:"Fixtures we're using to build the patterns.",children:[(0,e.jsx)($e,{}),(0,e.jsx)(_e,{}),(0,e.jsx)(He,{}),(0,e.jsx)(ze,{}),(0,e.jsx)(Re,{})]}),(0,e.jsxs)(R,{id:"breadcrumb-addressed",title:"Addressed",description:"Covered by the patterns. Production migration is separate.",children:[(0,e.jsx)(Ie,{}),(0,e.jsx)(Ce,{}),(0,e.jsx)(Be,{}),(0,e.jsx)(Oe,{}),(0,e.jsx)(Ae,{}),(0,e.jsx)(V,{}),(0,e.jsx)(Le,{}),(0,e.jsx)(Ee,{}),(0,e.jsx)(Me,{}),(0,e.jsx)(Te,{})]}),(0,e.jsx)(R,{id:"breadcrumb-not-breadcrumbs",title:"Not breadcrumb migrations",description:"Menus and switchers that use breadcrumb styling.",children:(0,e.jsx)(V,{rootMenu:!0})})]})})}var B={WidthCasePattern:`import { Breadcrumb } from "@lovable.dev/pulse/breadcrumb";

<Breadcrumb
  overflowLabel={m.common_showMore()}
  aria-label="Breadcrumb"
  sx={styles.breadcrumb}
  labelWidth="wide"
  items={[{ label: "Maintenance jobs", to: "/lovable-admin/maintenance-jobs" }, { label: jobName }]}
/>`,ConnectorCasePattern:`import { Breadcrumb } from "@lovable.dev/pulse/breadcrumb";

<Breadcrumb
  overflowLabel={m.common_showMore()}
  aria-label="Breadcrumb"
  separator="slash"
  sx={styles.breadcrumb}
  items={[
    { label: "Connectors", icon: ConnectionsIcon, onClick: onShowConnectors },
    { label: "Slack", onClick: onShowConnector },
    { label: "New connection" },
  ]}
/>`,StorageCasePattern:`import { Breadcrumb } from "@lovable.dev/pulse/breadcrumb";

<Breadcrumb
  aria-label="Breadcrumb"
  overflowLabel="Show hidden folders"
  items={breadcrumbs.map((breadcrumb, index) => {
    const item = { key: breadcrumb.path, label: breadcrumb.name };
    return index === breadcrumbs.length - 1 ? item : {
      ...item,
      onClick: () => {
        onPathChange(breadcrumb.path);
        clearSelectedFile();
      },
    };
  })}
/>`,FolderCasePattern:`import { TitleToBreadcrumb } from "@lovable.dev/pulse/title-to-breadcrumb";
import { DropdownMenu } from "@lovable.dev/pulse/dropdown-menu";

<TitleToBreadcrumb
  overflowLabel={m.common_showMore()}
  aria-label="Breadcrumb"
  title={{ size: "xl" }}
  items={[
    { key: "projects", label: "Projects", to: "/dashboard/projects" },
    { key: "folder", label: "Pete’s Test Folder" },
  ]}
  currentKey="folder"
  slotAfter={<DropdownMenu triggerType="ellipsis" aria-label="Folder actions" actions={folderActions} />}
/>`,AutoOverflow:`import { Breadcrumb } from "@lovable.dev/pulse/breadcrumb";

<Breadcrumb
  overflowLabel={m.common_showMore()}
  aria-label="Breadcrumb"
  items={[
    { label: "Home", to: "/" },
    { label: "Workspace", to: "/workspace" },
    { label: "Campaigns", to: "/workspace/campaigns" },
    { label: "Autumn", to: "/workspace/campaigns/autumn" },
    { label: "Launch", to: "/workspace/campaigns/autumn/launch" },
    { label: "Assets" },
  ]}
/>`};function Re(){const[n,t]=(0,o.useState)(!1),a=[{key:"root",label:"Workspace campaign collections",onClick:()=>{},truncationMode:"ellipsis"},{key:"current",label:"Autumn campaign planning and source assets",truncationMode:"ellipsis",hint:n?"Updated today":void 0}];return(0,e.jsxs)("section",{className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsx)(p.Title,{as:"h3",size:"lg",children:"Ellipsis with full-name tooltips"}),(0,e.jsxs)(i,{size:"sm",onClick:()=>t(!n),children:["Hint · ",n?"On":"Off"]}),(0,e.jsx)("div",{className:"w-64 max-w-full",children:(0,e.jsx)(I,{"aria-label":"Ellipsis example",overflowLabel:k(),items:a,currentKey:"current"})}),(0,e.jsx)(T,{language:"tsx",code:`<TitleToBreadcrumb
  aria-label="Breadcrumb"
  overflowLabel={m.common_showMore()}
  items={[
    { key: "root", label: "Workspace campaign collections", onClick: onNavigate, truncationMode: "ellipsis" },
    { key: "current", label: "Autumn campaign planning and source assets", truncationMode: "ellipsis"${n?', hint: "Updated today"':""} },
  ]}
  currentKey="current"
/>`})]})}function ze(){const[n,t]=(0,o.useState)(!0),[a,r]=(0,o.useState)(!1),c=[{key:"projects",label:"Projects",onClick:()=>{}},{key:"folder",label:"Pete’s Test Folder",onClick:()=>{}},{key:"collection",label:"Campaign assets",icon:z,skeleton:n}];return(0,e.jsxs)("section",{className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsx)(p.Title,{as:"h3",size:"lg",children:"Loading an item"}),(0,e.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,e.jsx)(i,{size:"sm",onClick:()=>t(!n),children:n?"Resolve label":"Load again"}),(0,e.jsxs)(i,{size:"sm",onClick:()=>r(!a),children:["Separator · ",a?"Slash":"Chevron"]})]}),(0,e.jsxs)("div",{className:"grid gap-4 md:grid-cols-2",children:[(0,e.jsxs)(C,{sx:f.column,children:[(0,e.jsx)(p.Title,{as:"h4",size:"sm",children:"Breadcrumb"}),(0,e.jsx)(w,{overflowLabel:k(),"aria-label":"Loading breadcrumb",items:c,separator:a?"slash":"chevron"})]}),(0,e.jsxs)(C,{sx:f.column,children:[(0,e.jsx)(p.Title,{as:"h4",size:"sm",children:"TitleToBreadcrumb"}),(0,e.jsx)(I,{overflowLabel:k(),"aria-label":"Loading title",title:{as:"h3"},items:c,currentKey:"collection",separator:a?"slash":"chevron"})]})]}),(0,e.jsxs)(C,{sx:f.column,children:[(0,e.jsx)(p.Title,{as:"h4",size:"sm",children:"Icon with a loading label"}),(0,e.jsx)(w,{overflowLabel:k(),"aria-label":"Icon with a loading label",separator:a?"slash":"chevron",items:[...c.slice(0,2),{key:"collection",icon:z,label:"Campaign assets",skeleton:n}]}),(0,e.jsx)(T,{language:"tsx",code:`<Breadcrumb
  overflowLabel={m.common_showMore()}
  aria-label="Breadcrumb"
  items={[
    { label: "Projects", to: "/dashboard/projects" },
    { label: "Pete’s Test Folder" },
    {
      key: "collection",
      icon: ProjectsIcon,
      label: "Campaign assets",
      skeleton: ${n},
    },
  ]}
/>`})]}),(0,e.jsx)(T,{language:"tsx",code:`const items = [
  { key: "projects", label: "Projects", to: "/dashboard/projects" },
  { key: "folder", label: "Pete’s Test Folder" },
  { key: "collection", label: "Campaign assets", icon: ProjectsIcon, skeleton: ${n} },
];

<Breadcrumb overflowLabel={m.common_showMore()} aria-label="Breadcrumb" items={items} separator="${a?"slash":"chevron"}" />
<TitleToBreadcrumb overflowLabel={m.common_showMore()} aria-label="Breadcrumb" items={items} currentKey="collection" separator="${a?"slash":"chevron"}" />`})]})}function $e(){return(0,e.jsxs)("section",{id:"title-to-breadcrumb-spike",className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsx)(p.Title,{as:"h3",size:"lg",children:"TitleToBreadcrumb · Route transition"}),(0,e.jsx)(De,{resizable:!0,showCode:!0})]})}function De({initialInside:n=!1,resizable:t=!1,showCode:a=!1}){const[r,c]=(0,o.useState)("xl"),[m,s]=(0,o.useState)(960),[d,b]=(0,o.useState)(n?"folder":"projects"),[l,h]=(0,o.useState)(!1),g=[{key:"projects",label:"Projects"},{key:"campaigns",label:"Campaigns"},{key:"folder",label:l?"October launch assets and campaign planning":S}],u=`import { useEffect, useRef, useState } from "react";
import { TitleToBreadcrumb } from "@lovable.dev/pulse/title-to-breadcrumb";
import { Button } from "@lovable.dev/pulse/button";
import { DropdownMenu } from "@lovable.dev/pulse/dropdown-menu";

function Example() {
  const [currentKey, setCurrentKey] = useState("projects");
  const [longName, setLongName] = useState(false);

  // Live state: currentKey = ${JSON.stringify(d)}, longName = ${l}
  const items = [
    { key: "projects", label: "Projects", onClick: () => setCurrentKey("projects") },
    { key: "campaigns", label: "Campaigns", onClick: () => setCurrentKey("campaigns") },
    {
      key: "folder",
      label: longName ? "October launch assets and campaign planning" : "Pete’s Test Folder",
      onClick: () => setCurrentKey("folder"),
    },
  ];

  return (
    <>
      <Button onClick={() => setCurrentKey(currentKey === "projects" ? "folder" : "projects")}>
        Toggle route
      </Button>
      <TitleToBreadcrumb
  overflowLabel={m.common_showMore()}
        aria-label="Route preview"
        title={{ as: "h3", size: "${r}" }}
        items={items}
        currentKey={currentKey}
        slotAfter={
          currentKey === "folder" && (
            <DropdownMenu triggerType="ellipsis"
              aria-label="Folder actions"
              actions={[{ label: "Toggle long folder name", onClick: () => setLongName(!longName) }]}
            />
          )
        }
      />
    </>
  );
}`;return(0,e.jsxs)("div",{className:"flex min-w-0 flex-col gap-4",children:[(0,e.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[t&&(0,e.jsxs)(i,{size:"sm",onClick:()=>s(m===960?480:m===480?320:960),children:["Cycle preview width · ",m,"px"]}),(0,e.jsx)(i,{size:"sm",onClick:()=>b(d==="projects"?"folder":"projects"),label:"Toggle route"}),(0,e.jsxs)(i,{size:"sm",onClick:()=>c(r==="xl"?"sm":r==="sm"?"lg":"xl"),children:["Title size · ",r]})]}),(0,e.jsx)(C,{sx:f.frameWide,style:t?{width:m}:void 0,children:(0,e.jsx)(I,{overflowLabel:k(),"aria-label":"Route preview",title:{as:"h3",size:r},items:g.map(x=>({...x,onClick:()=>b(x.key)})),currentKey:d,slotAfter:d==="folder"?(0,e.jsx)(G,{triggerType:"ellipsis","aria-label":"Folder actions",actions:[{label:"Toggle long folder name",onClick:()=>h(!l)}]}):void 0})}),a&&(0,e.jsx)(T,{language:"tsx",header:{label:"Title state and navigation",wrapToggle:!0},code:u})]})}function Oe(){const[n,t]=(0,o.useState)("Search"),a=["Home","Search","Category","Connection details","Loading","Access denied"],r=n==="Home"||n==="Access denied"?["Connectors"]:n==="Connection details"?["Connectors","Slack","Team workspace"]:["Connectors",n==="Category"?"App + chat":"Search"],c=r.map((s,d)=>({label:s,icon:d===0?F:n==="Connection details"&&d===r.length-1?z:void 0,...d<r.length-1?{onClick:()=>t(d===0?"Home":"Category")}:{}})),m=n==="Loading"?[{label:"Connectors",skeleton:!0}]:c.map(({onClick:s,...d})=>s?{...d,onClick:s}:d);return(0,e.jsx)(N,{title:"Connector header states",audience:"customer",source:"web/modules/connectors/settings/dialog/ConnectorsSettingsView.tsx; ConnectorsAccessDeniedView.tsx",productRoute:{href:"https://lovable.dev/dashboard?connectors=",steps:"Search, filter a category, or open a connection. Access denied requires a workspace without connector access."},currentTitle:"Pattern version",currentCode:`<Breadcrumb overflowLabel={m.common_showMore()} aria-label="Breadcrumb" separator="slash" items={[
${m.map(s=>`  { label: ${JSON.stringify(s.label)}${"skeleton"in s?", skeleton: true":""}${"icon"in s&&s.icon?`, icon: ${s.icon===F?"ConnectionsIcon":"ProjectsIcon"}`:""}${"onClick"in s?", onClick: onNavigate":""} },`).join(`
`)}
]} />`,current:(0,e.jsx)("div",{className:"border-primary-pulse flex min-h-14 items-center gap-2 border-b-[length:var(--border-default)] px-4 py-3 md:min-h-10 md:py-2 md:pr-2 md:pl-6",children:(0,e.jsx)(w,{overflowLabel:k(),"aria-label":"Breadcrumb",separator:"slash",sx:f.breadcrumb,items:m})}),children:(0,e.jsx)("div",{className:"flex flex-wrap gap-2",children:a.map(s=>(0,e.jsx)(i,{size:"sm","aria-pressed":n===s,onClick:()=>t(s),children:s},s))})})}function V({rootMenu:n=!1}){const[t,a]=(0,o.useState)("File"),[r,c]=(0,o.useState)(!1),[m,s]=(0,o.useState)(!1),[d,b]=(0,o.useState)(480),[l,h]=(0,o.useState)(n?"library":"file"),g=(0,o.useRef)(["library","campaigns"]),u=(0,o.useRef)(null),x=(0,o.useRef)(!1),y=v=>{v!==l&&(g.current.push(l),x.current=!0,h(v))},L=()=>{const v=g.current.pop()??"library";v!==l&&(x.current=!0,h(v))};(0,o.useEffect)(()=>{x.current&&(u.current?.focus({preventScroll:!0}),x.current=!1)},[l]);const A=l==="file"?"campaign-brief":l,P=l==="library"?"Library":l==="collections"?"Collections":l==="campaigns"?"Campaigns":t==="Long name"?"October launch assets and campaign planning final approved":"Campaign brief",M=l==="file"?[{key:"library",label:"Library",onClick:()=>y("library")},{key:"campaigns",label:"Campaigns",onClick:()=>y("campaigns")}]:l==="campaigns"?[{key:"library",label:"Library",onClick:()=>y("library")}]:[],j=l==="file"&&t!=="Folder"?".pdf":"",_=t==="Accessory"?(0,e.jsx)($,{children:"Shared"}):void 0,O=n?{label:"Navigate files",items:[{key:"library",label:"Back to library",onClick:()=>y("library")},{key:"collections",label:"Back to collections",onClick:()=>y("collections")}]}:void 0,X=O?`
  navigation={{
    label: "Navigate files",
    items: [
      { key: "library", label: "Back to library", onClick: () => setLocation("library") },
      { key: "collections", label: "Back to collections", onClick: () => setLocation("collections") },
    ],
  }}`:"",Z=`title=${JSON.stringify(P)}
  titleSuffix=${JSON.stringify(j)}
  titleLoading={${t==="Loading"}}
  compact={${r}}
  trailingSeparator={${t==="Folder"}}`;return(0,e.jsx)(N,{title:n?"Files root navigation menu":"Files ancestor trail",audience:"customer",source:"web/modules/files/view/FilesHeader.tsx",productRoute:{href:"https://lovable.dev/dashboard/projects",steps:"Open a project → Files, then a folder or file. Hover a long filename or use the ancestor links to navigate."},currentCode:we,patternCode:`const [currentKey, setCurrentKey] = useState("campaign-brief");
const history = useRef(["library", "campaigns"]);
const goBack = () => setCurrentKey(history.current.pop() ?? "library");
const onNavigate = (key) => {
  history.current.push(currentKey);
  setCurrentKey(key);
};
<div className="flex min-w-0 items-center gap-2">
  <Button variant="text" icon={ChevronLeftIcon} aria-label="Back in Files" onClick={goBack} />
  <Breadcrumb
  preserveRoot
  overflowLabel={m.common_showMore()}
  aria-label="Files"
  activeItem={{ as: "h2", tabIndex: -1, "aria-label": ${JSON.stringify(P)} }}
  separator="slash"
  items={[
${(r?[]:M).map(v=>`    { key: "${v.key}", label: "${v.label}", onClick: () => onNavigate("${v.key}") },`).join(`
`)}
    { key: "${A}", ${t==="Accessory"?"slotAfter: <Badge>Shared</Badge>, ":""}${t==="Loading"?`label: ${JSON.stringify(P)}, suffix: ${JSON.stringify(j)}, skeleton: true`:`label: ${JSON.stringify(P)}, suffix: ${JSON.stringify(j)}, hint: ${JSON.stringify(j?"PDF document · 240 KB":"Collection · 12 files")}`} },
  ]}
/>
</div>`,current:(0,e.jsxs)("div",{style:{width:d},className:"max-w-full",children:[(0,e.jsx)(he,{title:P,titleSuffix:j||void 0,titleLoading:t==="Loading",titleAccessory:_,titleDescription:j?"PDF document · 240 KB":"Collection · 12 files",compact:r,titleMuted:m,headingRef:u,headingId:n?"files-root-title":"files-ancestor-title",breadcrumbs:M,navigation:O,trailingSeparator:t==="Folder",onBack:L}),(0,e.jsx)(T,{code:`<FilesHeader
  ${Z}
  breadcrumbs={breadcrumbs}${X}
/>`,language:"tsx"})]}),pattern:!n&&(0,e.jsxs)("div",{style:{width:d},className:"flex max-w-full items-center gap-2",children:[(0,e.jsx)(i,{variant:"text",icon:q,"aria-label":"Back in Files",onClick:L}),(0,e.jsx)(w,{preserveRoot:!0,overflowLabel:k(),"aria-label":"Files",activeItem:{as:"h2",tabIndex:-1,"aria-label":P},separator:"slash",items:[...r?[]:M,t==="Loading"?{key:A,label:P,suffix:j,skeleton:!0,slotAfter:_}:{key:A,slotAfter:_,label:P,suffix:j,hint:j?"PDF document · 240 KB":"Collection · 12 files"}]})]}),children:(0,e.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(n?[]:["File","Folder","Long name","Loading","Accessory"]).map(v=>(0,e.jsx)(i,{size:"sm","aria-pressed":t===v,onClick:()=>{a(v),y("file")},children:v},v)),(0,e.jsx)(i,{size:"sm","aria-pressed":r,onClick:()=>c(!r),label:"Compact"}),(0,e.jsx)(i,{size:"sm","aria-pressed":m,onClick:()=>s(!m),label:"Muted"}),(0,e.jsxs)(i,{size:"sm",onClick:()=>b(d===480?280:480),children:["Width · ",d,"px"]})]})})}function Ee(){const[n,t]=(0,o.useState)(!1),[a,r]=(0,o.useState)(!0),[c,m]=(0,o.useState)(480),[s,d]=(0,o.useState)(!1),b=[{id:"campaigns",name:"Campaigns"},{id:"autumn",name:"Autumn"},{id:"launch",name:"Launch"},{id:"petes-test-folder",name:S}],l=(a?b:b.slice(-1)).map(({id:u,name:x},y,L)=>({id:u,parent_id:L[y-1]?.id,name:s?`${x} assets and campaign planning`:x,workspace_id:"lab",visibility:U.Workspace,created_at:0,updated_at:0,created_by:"lab"})),h=l[l.length-1],g=[{key:"projects",label:"Projects",link:{to:"/dashboard/projects"}},...l.map(u=>({key:u.id,label:u.name,sensitive:!0,translate:"no",skeleton:n,onClick:()=>r(!1)}))];return(0,e.jsxs)(N,{title:"Folder loading and nested ancestors",audience:"customer",source:"web/modules/dashboard/components/Navbar/FolderBreadcrumb.tsx",productRoute:{href:"https://lovable.dev/dashboard/projects",steps:"Open nested folders. The product menu keeps folder icons and indentation. Loading is visible while folder data arrives."},currentCode:J,patternCode:`<TitleToBreadcrumb overflowLabel={m.common_showMore()} aria-label="Breadcrumb" title={{ as: "h3" }}
  items={${JSON.stringify(g.map(u=>({key:u.key,label:u.label,..."skeleton"in u?{skeleton:u.skeleton,sensitive:u.sensitive,translate:u.translate}:{}})),null,2)}}
  currentKey=${JSON.stringify(h.id)}
/>`,current:(0,e.jsx)("div",{style:{width:c},className:"max-w-full",children:(0,e.jsx)(Y,{folders:n?void 0:l,currentFolder:n?void 0:h,actions:null})}),pattern:(0,e.jsx)("div",{style:{width:c},className:"flex max-w-full flex-col gap-3",children:(0,e.jsx)(I,{overflowLabel:k(),"aria-label":"Breadcrumb",title:{as:"h3"},items:g,currentKey:h.id})}),children:[(0,e.jsxs)("div",{className:"flex flex-col gap-2",children:[(0,e.jsx)(p.Title,{as:"h4",size:"sm",children:"Decision: no indentation in the pattern"}),(0,e.jsxs)(p.Body,{as:"p",size:"sm",children:['The overflow menu uses a flat list in ancestor order. Spectrum explains: "Adding indentation to the menu items does not add value to understanding the hierarchy".'," ",(0,e.jsx)(D,{href:"https://spectrum.adobe.com/fragments/components/breadcrumbs/usage-guidelines",newTab:!0,sx:f.link,UNSAFE_className:"underline-offset-2",children:"Spectrum breadcrumb guidance"})]}),(0,e.jsx)(p.Body,{as:"p",size:"sm",children:"Pete felt the indented treatment looked bad and would cause issues. We decided not to carry it into the pattern; matching product indentation is not a migration blocker."})]}),(0,e.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,e.jsxs)(i,{size:"sm",onClick:()=>t(!n),children:["Loading · ",n?"On":"Off"]}),(0,e.jsxs)(i,{size:"sm",onClick:()=>r(!a),children:["Nested · ",a?"On":"Off"]}),(0,e.jsxs)(i,{size:"sm",onClick:()=>d(!s),children:["Long names · ",s?"On":"Off"]}),(0,e.jsxs)(i,{size:"sm",onClick:()=>m(c===480?280:480),children:["Width · ",c,"px"]})]})]})}export{mn as default};
