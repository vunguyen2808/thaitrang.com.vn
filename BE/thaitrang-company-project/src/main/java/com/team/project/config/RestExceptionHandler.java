package com.team.project.config;

import com.fasterxml.jackson.databind.JsonMappingException;
import com.team.project.lib.rest.AbstractRestExceptionHandler;
import com.team.project.lib.rest.ErrorField;
import com.team.project.lib.rest.RestResponse;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.TypeMismatchException;
import org.springframework.context.MessageSource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.BindException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MissingRequestValueException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.LocaleResolver;

import java.util.ArrayList;
import java.util.List;

@Slf4j
@RestControllerAdvice
public final class RestExceptionHandler extends AbstractRestExceptionHandler {
    private final AppProperties appProperties;

    public RestExceptionHandler(AppProperties appProperties, MessageSource messageSource, LocaleResolver localeResolver) {
        super(messageSource, localeResolver);
        this.appProperties = appProperties;
    }

    @ExceptionHandler(TypeMismatchException.class)
    public ResponseEntity<RestResponse<?>> handleTypeMismatchException(TypeMismatchException ex, HttpServletRequest request) {
        String errorMessage = messageSource.getMessage("Exception.TypeMismatch", new String[]{ex.getPropertyName()}, localeResolver.resolveLocale(request));
        RestResponse<?> response = RestResponse.error(errorMessage, HttpStatus.BAD_REQUEST.value(), null);
        logRequestError(ex, response, request);
        return ResponseEntity.status(resolveHttpStatus(HttpStatus.BAD_REQUEST)).body(response);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<RestResponse<?>> handleHttpMessageNotReadableException(HttpMessageNotReadableException ex, HttpServletRequest request) {
        String errorMessage = messageSource.getMessage("Exception.InvalidRequestContent", null, localeResolver.resolveLocale(request));
        List<ErrorField> errorFields = null;
        if (ex.getCause() instanceof JsonMappingException jsonMappingException) {
            List<JsonMappingException.Reference> errorList = jsonMappingException.getPath();
            if (!errorList.isEmpty()) {
                errorFields = new ArrayList<>();
                for (JsonMappingException.Reference error : errorList) {
                    if (error.getFrom() instanceof ArrayList<?>)
                        continue;
                    ErrorField errorField = new ErrorField();
                    errorField.setField(error.getFieldName());
                    errorFields.add(errorField);
                }
            }
        }
        RestResponse<?> response = RestResponse.error(errorMessage, HttpStatus.BAD_REQUEST.value(), errorFields);
        logRequestError(ex, response, request);
        return ResponseEntity.status(resolveHttpStatus(HttpStatus.BAD_REQUEST)).body(response);
    }

    @ExceptionHandler(MissingRequestValueException.class)
    public ResponseEntity<RestResponse<?>> handleMissingRequestValueException(MissingRequestValueException ex, HttpServletRequest request) {
        String[] params = null;
        if (ex instanceof MissingServletRequestParameterException) {
            params = new String[]{((MissingServletRequestParameterException) ex).getParameterName()};
        }
        //String defaultMessage = StringUtils.hasText(ex.getBody().getDetail()) ? ex.getBody().getDetail() : ex.getMessage();
        String errorMessage = messageSource.getMessage("Exception.MissingRequestValue", params, localeResolver.resolveLocale(request));
        RestResponse<?> response = RestResponse.error(errorMessage, HttpStatus.BAD_REQUEST.value(), null);
        logRequestError(ex, response, request);
        return ResponseEntity.status(resolveHttpStatus(HttpStatus.BAD_REQUEST)).body(response);
    }

    @ExceptionHandler(BindException.class)
    public ResponseEntity<RestResponse<?>> handleBindException(BindException ex, HttpServletRequest request) {
        String errorMessage = messageSource.getMessage("Exception.InvalidRequestContent", null, localeResolver.resolveLocale(request));
        List<FieldError> errorList = ex.getFieldErrors();
        List<ErrorField> errorFields = null;
        if (!errorList.isEmpty()) {
            errorFields = new ArrayList<>();
            for (FieldError error : errorList) {
                ErrorField errorField = new ErrorField();
                errorField.setField(error.getField());
                errorField.setValue(String.valueOf(error.getRejectedValue()));
                errorField.setMessage(messageSource.getMessage(error, localeResolver.resolveLocale(request)));
                errorFields.add(errorField);
            }
        }
        RestResponse<?> response = RestResponse.error(errorMessage, HttpStatus.BAD_REQUEST.value(), errorFields);
        logRequestError(ex, response, request);
        return ResponseEntity.status(resolveHttpStatus(HttpStatus.BAD_REQUEST)).body(response);
    }

    @Override
    public HttpStatus resolveHttpStatus(HttpStatus status) {
        if (appProperties.getStatusCode() == AppProperties.StatusCode.OK) {
            return HttpStatus.OK;
        } else {
            return super.resolveHttpStatus(status);
        }
    }
}
