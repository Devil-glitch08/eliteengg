$key = "AIzaSyD1FXuE64EQUm8nGpllUvz8XAQRxlJhtxg"
$prompt = "You are an expert Indian agricultural pathologist and agronomist. Analyze this crop image.`nProvide your response strictly in the following format:`nIssue: [Identify the crop and name the specific disease, pest, or nutrient deficiency visible]`nCure: [Recommend specific chemical pesticides, fungicides, or natural cures available in India to treat it]`nAction: [What immediate steps should the farmer take? Provide specific fertilizer recommendations to boost recovery]`n`nBe specific about exact fertilizer names (e.g., NPK 19:19:19, Urea) and pesticide names (e.g., Imidacloprid, Neem Oil).`nCRITICAL INSTRUCTION: You MUST keep the exact English labels with a colon (`"Issue:`", `"Cure:`", `"Action:`") at the start of each line. Do not format them with markdown bolding (**). Only translate the text that comes AFTER the label into the requested language if a language is specified.`n`nIMPORTANT: You MUST reply entirely in Marathi language."

$data = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg=="

$bodyObj = @{
    contents = @(
        @{
            parts = @(
                @{ text = $prompt },
                @{ inlineData = @{ mimeType = "image/png"; data = $data } }
            )
        }
    )
    generationConfig = @{ temperature = 0.4; maxOutputTokens = 2048 }
}

$body = $bodyObj | ConvertTo-Json -Depth 10 -Compress

try {
    $response = Invoke-RestMethod -Uri "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$key" -Method Post -ContentType "application/json" -Body $body
    $text = $response.candidates[0].content.parts[0].text
    Write-Host "RESPONSE DATA:"
    Write-Host $text
} catch {
    Write-Host "Error: $_"
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $reader.ReadToEnd()
    }
}
