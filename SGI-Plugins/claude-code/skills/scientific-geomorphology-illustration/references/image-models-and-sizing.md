# Image tools and output dimensions

Use this reference before a preview, new render, content edit or camera edit. Skip it for research or maintenance without image generation.

## Identify the renderer in this session

1. Inspect the available image tools and the schema for the intended action. Record the actual renderer/model ID when exposed, the tool or endpoint, the operation and any sizing restrictions in the current interface. An explicitly requested model is a preference until the tool can use it. The conversation model, a generic provider name, an image from an earlier turn and a catalogue entry cannot identify the current renderer.
2. Honor the selected model. When selection is delegated and equivalent tools are already available within the user's scope, prefer GPT Image 2.6 Sunburst for detailed work and 2.6 Flare for a speed-first draft. The fallback order for equivalent capabilities is Nano Banana 2.1, Ideogram 4.6, Seedream 5.5, FLUX 3 Image, Grok Imagine 2.0 and Qwen Image 3.0 Pro. GPT Image 2.5 Sunburst and Nano Banana Pro are supported alternatives when selected. This preference is subordinate to the requested mode, canvas and preservation requirements. A missing selected tool, a change of model or an external route with different access needs is a choice to surface to the user.
3. If the host hides the model, identify the image tool by its exposed name and say the renderer version is undisclosed when it affects the decision. Use that tool's documented controls. For example, the built-in ImageGen tool may accept size only as a prompt hint. OpenAI Images API limits do not establish the controls of a built-in tool. Claude can assist with prompts and visual review. Use the actual connected generator's profile when Claude orchestrates image generation. [Anthropic](https://support.claude.com/en/articles/9002504-can-claude-produce-images)

The [capability catalog](image-model-capabilities.json) records documented API and MCP sizing by model and operation. It neither connects an endpoint nor establishes availability. Check the active schema alongside its source. New model versions, another host UI or a different endpoint require their own evidence. Apply the tighter verified limits. If documented controls conflict or leave exact support unclear, treat the result as unverified and explain what the active tool does expose.

## Resolve the size before calling the generator

- Resolve the user's target width × height in pixels using `canvas-formats.md`. A screen standard, a print size and a model tier can imply different dimensions. When the user explicitly asks to match a reference's size, measure that reference. Existing-sheet size and pixel locks remain binding. If only the aspect ratio was chosen, resolve the pixel size or tier before generation.
- Check both the active tool and the chosen operation for native support. Explicit pixel parameters, documented ratio-and-tier combinations and source-size edit modes can establish a native size. A prompt, `auto`, a tier like `4K`, or a nominal `3:2` alone cannot establish exact dimensions. Check the effect of references, masking, quality and any source limits. Use the actual size parameter or the exact documented preset in the render request.
- If exact sizing is unsupported or cannot be verified, tell the user **before rendering**. Name the active renderer/tool and the requested size, then show its supported sizes relevant to that orientation or its verified restrictions. Give actual width × height for each suggested preset when documented. If only ratios and tiers are known, say that the exact pixel result is unavailable. Discuss the current renderer only unless an alternative is needed and available.
- Wait for the user to select a supported size, authorize a different available renderer, or choose an explicitly described export from an agreed native size. Use an already authorized fallback without asking again if it still satisfies the contract. Do not silently switch model, substitute a preset, crop, stretch, pad, upscale or relabel a size. Explain any proposed border, resampling or difference from the requested shape. A separately approved export must retain scoped content and map locks.
- For a protected map, `uploaded-map-workflow.md` may permit a regional patch rendered on a supported working canvas and placed with the existing authorized workflow on the original sheet. Validate both the working tool size and the final sheet coordinates and pixels. If neither the native route nor an authorized patch can retain the sheet, surface the conflict before a full-sheet edit.

## Check a concrete request locally

Use the catalog directly, or run the standard-library helper with the observed identifiers. It returns JSON and exits `0` for documented support, `1` for unsupported, and `2` for unverified sizing or incorrect command usage. `settings` contains size arguments as field paths. The actual tool schema governs how to send them.

```text
python -B scripts/check_image_model_size.py --surface openai-images --model gpt-image-2.6-sunburst --size 3840x2160
python -B scripts/check_image_model_size.py --surface gemini-interactions --model gemini-nano-banana-2.1 --size 3840x2160
```

Use `--operation edit --source-size WIDTHxHEIGHT` for source-size edits. Ideogram `generate` with a mask uses the `ideogram-generate-masked` profile and source size, while `ideogram-precise-edit` has additional whole-image and context-window rules. For FLUX direct API include `--references` on a new scene with references. For quality-specific limits pass the effective `--quality`. A known exact-size enum in the **actual** tool can be supplied with repeated `--tool-size` arguments. Supply the complete enum and omit the model argument when it is hidden. The helper does not inspect accounts, buy, connect or contact providers. Without Python, apply the same decision from the profile and tool schema.

Example when Gemini Nano Banana 2.1 is the confirmed active API renderer:

> لو اخترت ‎4K UHD بمقاس ‎3840×2160، المقاس ده غير متاح مباشرةً في Nano Banana 2.1. إعداد ‎16:9 عنده يطلع ‎1376×768 في 1K، أو ‎2752×1536 في 2K، أو ‎5504×3072 في 4K. نقدر نستخدم مقاسًا من دول لو يناسبك، أو نراجع طريقة إخراج تحقق ‎3840×2160 بالضبط.

[Google's documented pixel dimensions](https://aistudio.google.com/docs/image-generation#aspect-ratios-and-image-size)

## Verify delivery

Measure the saved result before handing it over, even when the request used an exact size setting. Record the chosen model/tool, requested size, native setting and measured native/final sizes when relevant. For a new image use `python -B scripts/check_dimensions.py result.png --expected WIDTHxHEIGHT` with the selected pixel target. For a preserved-size edit use the existing `original.png edited.png` form, plus the full map preservation check where applicable. A mismatch fails size acceptance. Report the measured value, then use an authorized correction or leave the candidate as a draft. If the output cannot be measured, report the dimension check as unverified.

Use the returned sizing result with the same active surface, model, edit/generation route and exact requested dimensions. Record the actual edit target, guide and mask support independently. Capture user-requested, resolved, sent and measured values. A permitted rescale, crop or recomposition needs explicit scope and a supported route. Record the resulting artifact and its measured format, pixels, DPI or ICC profile as applicable.
