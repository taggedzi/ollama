package server

import "github.com/ollama/ollama/api"

type modelCaches struct {
	recommendations *modelRecommendationsCache
	show            *modelShowCache
}

func newModelCaches(getShowModelInfo func(api.ShowRequest) (*api.ShowResponse, error)) *modelCaches {
	show := newModelShowCache()
	show.getModelInfo = getShowModelInfo
	recommendations := newModelRecommendationsCache()
	recommendations.loadSnapshot()
	return &modelCaches{
		recommendations: recommendations,
		show:            show,
	}
}
