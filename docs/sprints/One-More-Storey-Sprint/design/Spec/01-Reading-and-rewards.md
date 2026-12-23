# Reading and rewards

## Finding and finishing a book

1. Search by title, author or ISBN. Show the cover, title and author. Allow manual entry for school readers, unavailable editions and search outages. Paper and Kindle use the same flow.
2. Save to **Want to read**, start **Reading**, or log a book just finished. **Favourites** is a separate flag. Optional page or percentage entries help the child find her place. Even 100% leaves the finish action to the reader.
3. Before the finish action, show the exact award if known. A tap on **I finished it!** opens a short confirmation showing the title and a choice to finish or cancel. A confirmed finish adds a dated event. The child sees the award, any newly opened rooms and a choice of **See my shelf** or **Decorate**. Never require a quiz or a timed session.
4. **Read again** starts a new, deliberate reading of a finished work. Keep its previous completions on the shelf and show the next award up front. One reader's history has no effect on the other.

## How much is a book worth?

Length measures the amount of text. The parent sets the challenge for each reader separately, with **At my level** as the suggested default. A long familiar book and a short difficult book can both be rewarding. Age recommendations can help discovery but do not add a second difficulty adjustment.

The table gives the full first-completion award. All ranges are inclusive. Multiply the base by the selected difficulty and round to the nearest whole point, with halves rounded up. The at-level column is the base. The family chose the multipliers. The brackets are a starting proposal.

| Words | Familiar ×0.75 | At my level ×1 | Challenging ×1.5 | Ambitious ×2 |
| ---: | ---: | ---: | ---: | ---: |
| 0–50 | 8 | 10 | 15 | 20 |
| 51–100 | 12 | 16 | 24 | 32 |
| 101–250 | 18 | 24 | 36 | 48 |
| 251–500 | 24 | 32 | 48 | 64 |
| 501–1,000 | 30 | 40 | 60 | 80 |
| 1,001–2,500 | 45 | 60 | 90 | 120 |
| 2,501–5,000 | 60 | 80 | 120 | 160 |
| 5,001–10,000 | 90 | 120 | 180 | 240 |
| 10,001–20,000 | 135 | 180 | 270 | 360 |
| 20,001–35,000 | 180 | 240 | 360 | 480 |
| 35,001–50,000 | 240 | 320 | 480 | 640 |
| 50,001–75,000 | 300 | 400 | 600 | 800 |
| 75,001+ | 375 | 500 | 750 | 1,000 |

**Rereads.** Each completed reread earns half the preceding award for that child and work, rounded down. After zero, keep counting readings and dates. A 40-point book pays 40, 20, 10, 5, 2, 1, 0. This keeps the combined payout below twice the first award. A new format, edition, changed ability or different cover cannot reset that history. A materially different abridged or retold version can be a separate work. Let a parent resolve ambiguous matches.

**One award, two figures.** Every award increases lifetime points and the available balance by the same amount. Buying an item reduces the available balance only. There is no extra currency or exchange rate. Show both figures with clear labels where they matter.

## Finding a reliable band

Use [Open Library](https://openlibrary.org/dev/docs/api/search) and [Google Books](https://developers.google.com/books/docs/v1/reference/volumes) for discovery and edition metadata. A search hit alone supplies no guarantee of a word count. Use a trusted matching count or a publisher range that sits within one band. Allow a parent to select the band directly without counting every word. Reuse that choice for both children and preserve the source with the book.

If no band is known, the reader can still finish. Show **On your shelf · points pending** and ask the parent to choose a band. Resolve outstanding readings in order, once, when the band is set. An unknown count is different from a confirmed wordless book. The latter can earn the first band. Avoid converting pages into words or asking a model to invent an exact count.

[Collins Big Cat](https://collins.co.uk/blogs/collins-schools/which-collins-big-cat-book-band-do-you-need) puts some 16-page books at 14–20 words and others at 90–170. Its longer readers extend into thousands. [AR BookFinder UK](https://www.arbookfind.co.uk/) can help a parent check a title. Treat a public lookup page as a manual reference. A catalogue API such as [ReadingRate](https://readingrate.com/developers) is an optional source of suggestions to check against the correct text. No paid feed is required.

## Examples and pace

| Book in the cited catalogue | Words | At level | Challenging |
| --- | ---: | ---: | ---: |
| [The Gruffalo](https://www.arbookfind.com/bookdetailprint.aspx?l=EN&q=42387) | 687 | 40 | 60 |
| [Fantastic Mr Fox](https://www.arbookfind.com/bookdetailprint.aspx?l=EN&q=5011) | 9,387 | 120 | 180 |
| [Matilda](https://www.arbookfind.com/bookdetailprint.aspx?l=EN&q=5429&slid=0) | 40,009 | 320 | 480 |

The catalogue counts above are examples. The game scores are our proposal. Check the edition, especially for adaptations.

Five different 51–100 word books each week at the reader’s level earn 80 points per week. A 320-point novel every four weeks averages the same, paid in one award. Over twelve weeks either pattern earns 960. The short-book reader gets the first room choice after three 16-point books, while the novel reader can choose five new rooms on finishing her first novel. Both have access to eleven rooms after twelve weeks.

The new house has 15 individually earned rooms. This draft spreads the earlier 1,500-point finish line across the whole house. A reader averaging 80 points a week reaches the last threshold in about 19 weeks. A reader averaging 40 needs about 38. Check the first month against both readers’ actual books before locking these values. Provide free starter choices from the first visit.

Save the score shown at confirmation. If the cost or score changed during preview, show the new figure before confirming. A parent can edit difficulty, band, first-read rewards, item prices and thresholds for future use. Preserve past awards, already earned room choices, opened rooms, owned furniture and saved layouts when tuning changes. Keep rereads tied to the last actual award. Lowering a room threshold can grant more choices, but increasing it never takes one away.
