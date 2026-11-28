import type { Cookie } from "../components/CookieCard/CookieCard";

// Placeholder cookies — swap emoji for real photos via the `image` field later.
export const cookies: Cookie[] = [
  {
    id: "kitchenSink",
    name: "kitchen sink cookie",
    emoji: "🍪",
    image: "/images/crack.jpg",
    x: "100px",
    y: "100px",
    rotate: -6,
    yield: "Makes about 20 at 55–60g",
    ingredients: [
      {
        label: "Dry",
        items: [
          "320g plain flour",
          "3 tsp cornflour",
          "½ tsp bicarb soda",
          "¼ tsp baking powder",
          "½ tsp salt",
        ],
      },
      {
        label: "Wet",
        items: [
          "225g butter, weighed before browning",
          "2 tbsp milk (puts back the water lost when browning)",
          "200g light brown sugar",
          "80g caster sugar",
          "1 egg + 1 yolk",
          "1 tsp vanilla",
        ],
      },
      {
        label: "Mix-ins",
        items: [
          "170g pretzel chocolate, in chunks",
          "150g homemade toffee shards (see below)",
          "50g Saladas, broken into 1.5–2cm pieces",
          "Flaky salt for the tops",
        ],
      },
      {
        label: "Toffee (makes ~300g — enough for two batches)",
        items: ["175g butter", "150g white sugar", "1½ tbsp water", "⅓ tsp salt"],
      },
    ],
    method: [
      "Make the toffee ahead: cook the butter, sugar, water and salt to 150°C, pour it thin onto baking paper and let it set, then smash into 5–10mm shards and store airtight.",
      "Brown the butter, scraping in all the brown bits. Chill until soft-set, not rock solid — soft butter is what makes these spread flat.",
      "Cream the butter with both sugars for 1–2 minutes. Beat in the egg, yolk, vanilla and milk.",
      "Mix in the dry ingredients until just combined.",
      "Fold in the chocolate and toffee. Add the Saladas last, with as few turns as possible.",
      "Roll into 55–60g balls. Tuck the toffee inside and press a Salada piece on the outside.",
      "Freeze. Sprinkle with flaky salt just before baking.",
    ],
  },
  { id: "pbShortbread", name: "peanut butter shortbread bar", emoji: "🧈", x: "440px", y: "110px", rotate: 4 },
  {
    id: "apple",
    name: "spiced apple caramels",
    emoji: "🍥",
    x: "780px",
    y: "90px",
    rotate: -3,
    yield: "Makes about 24",
    ingredients: [
      {
        items: [
          "500ml cloudy 100% apple juice (not alcoholic cider)",
          "125ml pure cream, 35%+ fat (not thickened cream)",
          "60g unsalted butter",
          "200g white sugar",
          "110g light brown sugar",
          "1 tsp cinnamon",
          "½ tsp salt, plus flaky salt (e.g. Maldon) for the tops",
        ],
      },
    ],
    method: [
      "Reduce the apple juice in a wide pan to about 60ml, which takes around 45 minutes. Pour it into a jug to check the volume. Don't rush this step, because it's where all the flavour comes from.",
      "Add the cream, butter, both sugars, cinnamon and salt. Use a big pot, because it foams up a lot once the cream goes in.",
      "Cook to 122°C on a thermometer and take it off the heat straight away. Going over is what makes them firm or grainy.",
      "Pour into the moulds and top with flaky salt.",
      "Once they've set, pop them out cold and wrap each one straight away in wax paper. Store airtight, and keep them in the fridge on hot days.",
    ],
  },
  {
    id: "matcha",
    name: "raspberry matcha cookies",
    emoji: "🍬",
    x: "1120px",
    y: "120px",
    rotate: 5,
    yield: "Makes about 8 at 80g",
    ingredients: [
      {
        label: "Dry",
        items: [
          "180g plain flour",
          "6g (1 tbsp) Ujinotsuyu matcha, sifted",
          "1 tbsp milk powder",
          "½ tsp baking powder",
          "½ tsp bicarb soda",
          "½ tsp salt",
        ],
      },
      {
        label: "Wet",
        items: ["115g butter, softened", "150g caster sugar", "1 egg", "1 tsp vanilla"],
      },
      {
        label: "Mix-ins",
        items: [
          "75g white chocolate, chopped, for the dough",
          "25g white chocolate, set aside for the tops",
          "60g McKenzie's Raspberry Bitz",
        ],
      },
    ],
    method: [
      "Sift the matcha in with the rest of the dry ingredients.",
      "Cream the butter and sugar, then beat in the egg and vanilla.",
      "Add the dry ingredients and mix until just combined.",
      "Fold in the white chocolate, with the Bitz last.",
      "Roll into 80g balls and freeze. Press the reserved white chocolate on top before baking.",
    ],
  },
  { id: "gingerbread", name: "golden gingerbread cookies", emoji: "⭐", x: "100px", y: "430px", rotate: -4 },
  { id: "biscoff", name: "biscoff espresso bark", emoji: "☕", x: "610px", y: "420px", rotate: 3 },
  { id: "miso", name: "miso maple stars", emoji: "🍁", x: "1120px", y: "440px", rotate: -5 },
];
