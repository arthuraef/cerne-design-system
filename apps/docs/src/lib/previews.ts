// Registro único de previews vivos por componente: a página do
// componente e a revisão visual agrupada (/revisao/) renderizam daqui,
// para a superfície revisada ser exatamente a publicada.
import ButtonPreview from '../components/previews/ButtonPreview.astro';
import InputPreview from '../components/previews/InputPreview.astro';
import SelectPreview from '../components/previews/SelectPreview.astro';
import CheckboxPreview from '../components/previews/CheckboxPreview.astro';
import CardPreview from '../components/previews/CardPreview.astro';
import DialogPreview from '../components/previews/DialogPreview.astro';
import TabsPreview from '../components/previews/TabsPreview.astro';
import ToastPreview from '../components/previews/ToastPreview.astro';
import RadioPreview from '../components/previews/RadioPreview.astro';
import SwitchPreview from '../components/previews/SwitchPreview.astro';
import TextareaPreview from '../components/previews/TextareaPreview.astro';
import BadgePreview from '../components/previews/BadgePreview.astro';
import AvatarPreview from '../components/previews/AvatarPreview.astro';
import AccordionPreview from '../components/previews/AccordionPreview.astro';
import BreadcrumbPreview from '../components/previews/BreadcrumbPreview.astro';
import TablePreview from '../components/previews/TablePreview.astro';
import LinkPreview from '../components/previews/LinkPreview.astro';
import IconButtonPreview from '../components/previews/IconButtonPreview.astro';
import TagPreview from '../components/previews/TagPreview.astro';
import KbdPreview from '../components/previews/KbdPreview.astro';
import DividerPreview from '../components/previews/DividerPreview.astro';
import CalloutPreview from '../components/previews/CalloutPreview.astro';
import CodeBlockPreview from '../components/previews/CodeBlockPreview.astro';
import FigurePreview from '../components/previews/FigurePreview.astro';
import SliderPreview from '../components/previews/SliderPreview.astro';
import EmptyStatePreview from '../components/previews/EmptyStatePreview.astro';
import PaginationPreview from '../components/previews/PaginationPreview.astro';
import MenuPreview from '../components/previews/MenuPreview.astro';
import SearchFieldPreview from '../components/previews/SearchFieldPreview.astro';
import CommandPalettePreview from '../components/previews/CommandPalettePreview.astro';
import HeaderPreview from '../components/previews/HeaderPreview.astro';
import FooterPreview from '../components/previews/FooterPreview.astro';
import SidebarPreview from '../components/previews/SidebarPreview.astro';
import ListRowPreview from '../components/previews/ListRowPreview.astro';
import SkipLinkPreview from '../components/previews/SkipLinkPreview.astro';
import MediaCardPreview from '../components/previews/MediaCardPreview.astro';
import StatPreview from '../components/previews/StatPreview.astro';
import TimelinePreview from '../components/previews/TimelinePreview.astro';
import DescriptionListPreview from '../components/previews/DescriptionListPreview.astro';
import AutocompletePreview from '../components/previews/AutocompletePreview.astro';
import SkeletonPreview from '../components/previews/SkeletonPreview.astro';
import ProgressPreview from '../components/previews/ProgressPreview.astro';
import StepperPreview from '../components/previews/StepperPreview.astro';
import DataGridPreview from '../components/previews/DataGridPreview.astro';
import DatePickerPreview from '../components/previews/DatePickerPreview.astro';
import RatingPreview from '../components/previews/RatingPreview.astro';
import TreeViewPreview from '../components/previews/TreeViewPreview.astro';
import DrawerPreview from '../components/previews/DrawerPreview.astro';

export const previews: Record<string, any> = {
  button: ButtonPreview, input: InputPreview, select: SelectPreview, checkbox: CheckboxPreview, card: CardPreview, dialog: DialogPreview, tabs: TabsPreview, toast: ToastPreview, radio: RadioPreview, switch: SwitchPreview, textarea: TextareaPreview, badge: BadgePreview, avatar: AvatarPreview, accordion: AccordionPreview, breadcrumb: BreadcrumbPreview, table: TablePreview, link: LinkPreview, 'icon-button': IconButtonPreview, tag: TagPreview, kbd: KbdPreview, divider: DividerPreview, callout: CalloutPreview, 'code-block': CodeBlockPreview, figure: FigurePreview, slider: SliderPreview, 'empty-state': EmptyStatePreview, pagination: PaginationPreview, menu: MenuPreview, 'search-field': SearchFieldPreview, 'command-palette': CommandPalettePreview, header: HeaderPreview, footer: FooterPreview, sidebar: SidebarPreview, 'list-row': ListRowPreview, 'skip-link': SkipLinkPreview, 'media-card': MediaCardPreview, stat: StatPreview, timeline: TimelinePreview, 'description-list': DescriptionListPreview,
  autocomplete: AutocompletePreview, skeleton: SkeletonPreview, progress: ProgressPreview, stepper: StepperPreview, 'data-grid': DataGridPreview, 'date-picker': DatePickerPreview, rating: RatingPreview, 'tree-view': TreeViewPreview, drawer: DrawerPreview,
};
