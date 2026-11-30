import {
  NotesColumn,
  NotesFooterGroup,
  NotesCookieName,
  NotesYield,
  NotesSection,
  NotesHeading,
  NotesSubHeading,
  NotesTimestamp,
  NotesCredit,
  IngredientGroup,
  IngredientsList,
  IngredientItem,
  MethodList,
  MethodItem,
} from "./NotesModal.styles";
import type { Cookie, IngredientGroup as IngredientGroupType } from "../CookieCard/CookieCard";

const timestamp = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
}).format(new Date(new Date().getFullYear(), 11, 25, 0, 1));

const defaultIngredients: IngredientGroupType[] = [{ items: ["(add your recipe here)"] }];
const defaultMethod = ["(add your recipe here)"];

// Shared notes body, used by both the draggable desktop NotesModal and the
// mobile notes sheet.
export default function NotesContent({ cookie }: { cookie: Cookie }) {
  const ingredientGroups = cookie.ingredients ?? defaultIngredients;
  const method = cookie.method ?? defaultMethod;

  return (
    <NotesColumn>
      <NotesTimestamp>{timestamp}</NotesTimestamp>
      <NotesCookieName>
        {cookie.name} {cookie.emoji}
      </NotesCookieName>
      {cookie.yield && <NotesYield>{cookie.yield}</NotesYield>}
      <NotesSection>
        <NotesHeading>Ingredients</NotesHeading>
        {ingredientGroups.map((group, i) => (
          <IngredientGroup key={i}>
            {group.label && <NotesSubHeading>{group.label}</NotesSubHeading>}
            <IngredientsList>
              {group.items.map((ingredient, j) => (
                <IngredientItem key={j}>{ingredient}</IngredientItem>
              ))}
            </IngredientsList>
          </IngredientGroup>
        ))}
      </NotesSection>
      <NotesFooterGroup>
        <NotesSection>
          <NotesHeading>Method</NotesHeading>
          <MethodList>
            {method.map((step, i) => (
              <MethodItem key={i}>{step}</MethodItem>
            ))}
          </MethodList>
        </NotesSection>
        {cookie.credit && <NotesCredit>{cookie.credit}</NotesCredit>}
      </NotesFooterGroup>
    </NotesColumn>
  );
}
