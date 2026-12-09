// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import SambaNova from 'sambanova';

const client = new SambaNova({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource completions', () => {
  test('create: only required params', async () => {
    const responsePromise = client.chat.completions.create({
      messages: [{ content: 'create a poem using palindromes', role: 'user' }],
      model: 'gpt-oss-120b',
    });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('create: required and optional params', async () => {
    const response = await client.chat.completions.create({
      messages: [{ content: 'create a poem using palindromes', role: 'user' }],
      model: 'gpt-oss-120b',
      audio: {},
      chat_template_kwargs: { enable_thinking: true },
      enable_queue_metrics: true,
      frequency_penalty: -2,
      function_call: 'string',
      functions: [{}],
      ignore_eos: true,
      logit_bias: {},
      logprobs: true,
      max_completion_tokens: 2048,
      max_tokens: 2048,
      metadata: {},
      min_p: 0,
      min_tokens: 0,
      modalities: ['string'],
      moderation: {},
      n: 1,
      parallel_tool_calls: true,
      prediction: {},
      presence_penalty: -2,
      prompt_cache_key: 'prompt_cache_key',
      prompt_cache_options: {},
      prompt_cache_retention: 'prompt_cache_retention',
      reasoning_effort: 'low',
      repetition_penalty: 1,
      response_format: {
        json_schema: {
          name: 'User',
          description: 'JSON schema for a simple user object',
          schema: {
            type: 'object',
            properties: {
              id: { type: 'string', description: 'Unique identifier for the user' },
              name: { type: 'string', description: 'Full name of the user' },
            },
            required: ['id', 'name'],
          },
          strict: false,
        },
        type: 'json_schema',
      },
      safety_identifier: 'safety_identifier',
      seed: 0,
      service_tier: 'service_tier',
      stop: '\n',
      stop_sequences: 'string',
      store: true,
      stream: false,
      stream_options: { include_usage: true },
      temperature: 0.7,
      tool_choice: 'none',
      tools: [
        {
          function: {
            name: 'name',
            description: 'description',
            parameters: { foo: 'bar' },
          },
          type: 'type',
        },
      ],
      top_k: 5,
      top_logprobs: 0,
      top_p: 1,
      user: 'user',
      verbosity: 'verbosity',
      web_search_options: {},
    });
  });
});
