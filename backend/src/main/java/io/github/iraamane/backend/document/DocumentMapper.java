package io.github.iraamane.backend.document;

import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface DocumentMapper {

    DocumentDto toDto(ApplicationDocument document);
}