# Daily story video: how to make one episode

**NEVER post these videos to Instagram, or anywhere except YouTube.** The user said so on 2026-12-29. The Metricool brand also holds the
user's Instagram for an unrelated project: only ever use the provider `youtube`, and never read out, change, move or delete the Instagram posts.

There are two slots, each run by its own scheduled task. The task's message says which slot it is.

| | evening | afternoon |
|---|---|---|
| Goes public | 18:00 America/Chicago, every day: **the one daily video** | 16:00 America/Chicago, **bonus only, most days nothing** |
| Uploads through | Windsor (1 upload a day) | Metricool, **at most 4 posts a calendar month** |
| Stories | singles or 3-parters, uses `ready` and `evening_next` | the promised last part of a story in `afternoon_next`, or a single follow-up when a video takes off |
| Video link | `bash publish_file.sh episodes/NAME` | `bash publish_file.sh episodes/NAME afternoon` |

Every entry in `posted` has a `slot`. Both slots share `past_stories`, so the two never tell the same kind of story twice in a row.
Always `git pull` before changing `state.json`, and again before pushing. Any kind of story that keeps people watching, not only scary ones.

**Pick a different kind of story each time** (see `kind` in `past_stories`; never the same kind twice in a row, and scary about one in three):
- scary or creepy
- mystery with a clue viewers can spot
- twist ending or mind-bending "what if"
- survival or a race against time
- funny, everything goes wrong
- sci-fi or strange new world
- emotional, with a surprise
- strange but true: real history, nature or science. Check every fact in two reliable sources, put the source links in the description,
  no living people, no tragedies used as entertainment, and call it true only if it is.

**Length:** a story can be a single video or 3 parts. Use 3 parts only when each part has its own payoff and a cliffhanger that earns it.
Singles end on the twist. For a single, set `part` to a short label such as "A 1 MINUTE MYSTERY", and drop "Part N of 3" from the title.
Style: original blocky 3D characters, fast narrator, captions, spooky sound.

## 1. Work out what is due
Read `state.json`. If `posted` already has today's date (America/Chicago) **for your slot**, stop: today is done.
**Afternoon slot is for bonuses only (user's rule since 2026-12-29).** The user shares Metricool's 20 free posts a month with another project,
so this slot must stay small. Make an afternoon video only if one of these is true:
1. `afternoon_next` holds an unfinished story whose next part was promised to viewers. Finish it, then set `afternoon_next` to null.
2. A real opportunity: a public video from the last 7 days has at least 1,000 views AND at least 3 times the median of the channel's other videos.
   Then make ONE single-video follow-up in the same spirit, once per hit (note the hit's video_id as `follow_up_to` in `posted`).
Otherwise make nothing. Never more than 4 `afternoon` posts in a calendar month. Never start a multi-part story in this slot.
As soon as you decide to make one, set `afternoon_planned` in `state.json` to today's date and push, before any other work.

`evening_next` says which story and part to make. `"story": "NEW"` means invent a new story and plan all 3 parts first.
Save the plan as `studio/episodes/SLUG-plan.md` so tomorrow's run can carry on from it. For parts 2 and 3, read that plan
and the earlier parts' `story.json` and `scenes.js`, and keep names, clothes, places and facts the same.

**Finished videos first (evening only).** If `ready` in `state.json` is not empty, do not make anything today. Take its first entry, check the link
answers with `curl -sI`, upload it with its own title and description (step 8), move it from `ready` to `posted`, and save (step 9).

**One upload a day (evening).** The Windsor free plan allows a single YouTube upload per day (it resets at midnight Pacific). Never do a test upload,
and check everything before uploading, because there is no second try. A changed title, description or time does not use an upload.

## 2. Set up
`cd studio && bash setup.sh`. It must print READY. (Run `voice.py` in the background: a full story takes about 3 minutes.)
Moods for `story.json`: none = spooky drone, `curious` = light plucks, `funny` = bouncy band with comic sounds (see `episodes/ball-1`).
Under water sounds (knock, bubbles, groan, sonar, warm), a giant and a baby octopus with curving arms, and a submarine are in `episodes/knock-1`.

**Before writing a new story,** read `studio/insights.md` (what has been working) and `studio/ideas.md` (viewer ideas).
The channel is TwistBox Stories. `render.py` adds the logo to the end card by itself.

**Openings decide everything.** The first sentence must raise a question within 2 seconds, and the first picture must already show the strange thing,
moving. Change the shot within the first 3 seconds. No slow build, no greeting.

## 3. Write `studio/episodes/SLUG-N/story.json`
Copy the shape of `episodes/lake-3/story.json`.
- 60 to 110 seconds of narration (about 190 to 330 words). Must be over 60 seconds.
- First line is the hook: something wrong in the first 3 seconds. No "hi guys", no recap longer than one line.
- Short spoken sentences. First person. Every part has its own payoff. Parts 1 and 2 end on a real cliffhanger; part 3 ends on a twist.
- The last line is the end card: "Part two, tomorrow." / "Part three, tomorrow." / "New story, tomorrow."
- `phone_from`: words from that point sound like a phone voice. `cues`: sound effects, listed at the top of `sound.py`.
- New idea every story. Check `past_stories`: do not reuse the setting, the threat or the twist.

Rules for content: original fiction, or checked facts for strange-but-true. No real people, brands, crimes or places. No copyrighted characters, and nothing
made to look like Roblox's or any other game's characters or logo. Suspense, not gore. No sexual content, no suicide or
self-harm, no graphic harm to children, no instructions for anything dangerous, no hate.

## 4. Record: `python3 voice.py episodes/SLUG-N`
It prints when each line starts. If the total is under 62 or over 115 seconds, edit the lines and run it again.
Then `python3 sound.py episodes/SLUG-N`.

## 5. Draw `studio/episodes/SLUG-N/scenes.js`
Learn from `episodes/lake-2/scenes.js` and `lake-3/scenes.js`. `kit.js` has the renderer, characters and ready-made sets.
- One scene per line, sometimes two: a new camera angle every 2 to 5 seconds. Always keep the camera or a character moving.
- **Build at least 3 new sets or props for each new story** out of `box(...)`, and give the characters a new look and light it to suit the mood (bright and colorful for funny, for example)
  (`person({leg,top,skin,hair,face:1,pocket})`). Do not just reuse the lake house: repeated-looking videos do badly and can lose monetization.
- Put new sets in their own group far away (x = 4000, 4400 ...) with their own lights, and hide them when not in use.
- `stage(name)` resets everything and shows one built-in set. Custom groups must be hidden and shown by you.
- Safe areas: captions sit at 75% of the height, the title covers the top 20% for the first 4 seconds. Keep faces between 20% and 65%.
- Whatever the line is about must be clearly visible, especially the scare.

## 6. Look before rendering
`python3 render.py episodes/SLUG-N still` and open `still.png`. Fix faces hidden behind things, cropped heads or arms, scenes that are
too dark, and pictures that do not match the words. Look again after fixing.

## 7. Render: `bash make.sh episodes/SLUG-N`
Takes 12 to 18 minutes. Run it in the background and wait in steps of under 10 minutes until `join.log` says DONE. Then take 6 frames out of
`final.mp4` with ffmpeg and check them. The file must be under 95 MB, with sound, 1080x1920.

## 8. Publish
`bash publish_file.sh episodes/SLUG-N` prints LINK. Upload that link to YouTube as **private with `publish_at` set to 18:00 America/Chicago today**
(if that is less than 10 minutes away or already past, use 15 minutes from now). Made for kids: false. Category 24.
- **Afternoon slot instead:** use Metricool `createScheduledPost`, brand 9372192, for 16:00 America/Chicago today, provider `youtube`, `autoPublish` true,
  the video link in `media`, the description in `text`, and `youtubeData`: title, type `short`, privacy `public`, category `ENTERTAINMENT`,
  `madeForKids` false, `isAiGeneratedContent` true, tags. If 16:00 is under 15 minutes away or past, use 20 minutes from now, but never after 17:00.
  Then call `getScheduledPosts` for today to confirm it is there once, with the video attached. Never create it twice.
- **Hashtags in the title (the user asked for this):** end every title with 2 or 3 short hashtags that truly fit the story, such as `#scary #storytime #shorts`,
  `#mystery #storytime #shorts`, `#plottwist`, `#scifi`, `#funny`. Never a trending tag that has nothing to do with the video. Hook first, tags last,
  whole title at most 100 characters. Put 3 to 5 fitting hashtags in the description too.
- Title: under 70 characters before the hashtags, a hook, then `| Part N of 3`.
- Change the tags, hashtags and wording below to fit the kind of story. For true stories say "True story" instead of "Fiction".
- Description: 1 to 2 line teaser, then the story name and part, then "An original scary story. Fiction. Story, narration and animation made with AI.",
  then `#scarystories #horrorstory #shorts`.

## 9. Save
Update `state.json` (add to `posted` with the video id, set `evening_next`, and after part 3 set `evening_next` to NEW and add the story to `past_stories` with its `kind`; a single does this straight away).
Commit `state.json`, the plan, `story.json` and `scenes.js`, plus any kit improvements, to `main` and push. Videos, sound and models are ignored by git.

## If something breaks
Never upload a video you have not checked, and never upload the same episode twice. If an upload call gives no clear answer, read the channel's
recent videos before trying again. If it cannot be fixed, post nothing, leave `state.json` alone, and say plainly what went wrong.
