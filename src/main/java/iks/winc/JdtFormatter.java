package iks.winc;

import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

import org.eclipse.jdt.core.JavaCore;
import org.eclipse.jdt.core.ToolFactory;
import org.eclipse.jdt.core.dom.AST;
import org.eclipse.jdt.core.dom.ASTParser;
import org.eclipse.jdt.core.dom.CompilationUnit;
import org.eclipse.jdt.core.formatter.CodeFormatter;
import org.eclipse.jdt.core.formatter.DefaultCodeFormatterConstants;
import org.eclipse.jface.text.Document;
import org.eclipse.text.edits.TextEdit;

/** Formats an in-memory compilation unit. No project classes or annotation processors are loaded. */
public final class JdtFormatter {
    public static void main(String[] args) throws Exception {
        String source = new String(System.in.readAllBytes(), StandardCharsets.UTF_8);
        try {
            String result = format(source, args[0], args[1], args[2]);
            System.out.write(result.getBytes(StandardCharsets.UTF_8));
            System.out.flush();
        } catch (IllegalArgumentException ex) {
            System.err.println(ex.getMessage());
            System.exit(1);
        }
    }

    private static String format(String source, String name, String indent, String width) throws Exception {
        Map<String, String> options = new HashMap<>(DefaultCodeFormatterConstants.getEclipseDefaultSettings());
        JavaCore.setComplianceOptions(JavaCore.VERSION_21, options);
        options.put(DefaultCodeFormatterConstants.FORMATTER_TAB_CHAR, JavaCore.SPACE);
        options.put(DefaultCodeFormatterConstants.FORMATTER_TAB_SIZE, indent);
        options.put(DefaultCodeFormatterConstants.FORMATTER_INDENTATION_SIZE, indent);
        options.put(DefaultCodeFormatterConstants.FORMATTER_LINE_SPLIT, width);
        options.put(DefaultCodeFormatterConstants.FORMATTER_COMMENT_LINE_LENGTH, width);

        // JDT can recover from broken syntax and still return partial edits. Keep the original in that case.
        ASTParser parser = ASTParser.newParser(AST.getJLSLatest());
        parser.setCompilerOptions(options);
        parser.setUnitName(name);
        parser.setSource(source.toCharArray());
        CompilationUnit unit = (CompilationUnit) parser.createAST(null);
        for (var problem : unit.getProblems()) {
            if (problem.isError()) {
                throw new IllegalArgumentException("Java 第 " + problem.getSourceLineNumber()
                        + " 行 " + problem.getMessage());
            }
        }

        CodeFormatter formatter = ToolFactory.createCodeFormatter(options, ToolFactory.M_FORMAT_EXISTING);
        int kind = name.equals("module-info.java") ? CodeFormatter.K_MODULE_INFO
                : CodeFormatter.K_COMPILATION_UNIT;
        TextEdit edits = formatter.format(kind | CodeFormatter.F_INCLUDE_COMMENTS, source, 0,
                source.length(), 0, "\n");
        if (edits == null) {
            throw new IllegalArgumentException("Eclipse JDT 无法解析当前 Java 文件。");
        }
        Document document = new Document(source);
        edits.apply(document);
        return document.get();
    }
}
